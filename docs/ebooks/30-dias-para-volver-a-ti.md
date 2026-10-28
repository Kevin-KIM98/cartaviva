# 30 días para volver a ti — 설계 + 견본 (승인 대기)

> 상태: 원고 완성 + 독자 검토 반영(2026-10-28). PDF는 docs/ebooks/pdf/, 빌더 tools/ebook/build_ebook.py (SPEC 5.22).
> `> **한국어 (검토용)**` 블록은 책에 넣지 않는다(영주 해석용).
> 문구는 모두 자체 작성, `check-phrases.mjs` 통과(실패 0·경고 0).

## 1. 설계

| 항목 | 내용 |
|---|---|
| 제목 | **30 días para volver a ti** |
| 부제 | El diario de 30 frases de CARTAVIVA / CARTAVIVA's 30-phrase journal |
| 표지 문구 | Una frase al día. Un pequeño paso. En 30 días, vuelves a ti. |
| 표지 시리즈 줄 | *Frases que suenan* · @cartaviva_frases |
| 형식 | 30일 챌린지 다이어리 (하루 1쪽, 체크칸 + "Lo que noté" 한 줄) |
| 언어 | 스페인어 본문 + 영어 작은 글씨 (2개 언어). 한국어판은 따로 뽑을 수 있게 원고만 보관 |
| 독자 | 지치고 흐트러진 18~35세 스페인어권 독자. 월초·월요일 밤에 산다 |
| 가격 | $9 |
| 분량 | 46쪽(판매용 PDF, 6×9in) |

### 구조

**앞부분**
1. Una carta de CARTAVIVA — 부끄러움 덜기, 약속, "Frases que suenan"으로 끝맺음
2. Por qué funciona — 작은 습관·짧은 글쓰기의 원리(근거는 조심스럽게, 가짜 인용 없음). 상담·치료가 아니라는 안내
3. Tu punto de partida — 점수표(에너지 · 마음의 평온 · 나를 대하는 다정함, 각 10점) + 30일 뒤의 나에게 한 줄
4. Qué esperar — 2주차에 흔들린다는 예고
5. Si un día no puedes — **La regla de la página de hoy**: 다시 시작하지 않는다, 밀린 날을 채우지 않는다, 오늘 쪽만 한다
6. Hazlo tuyo — 교대 근무, 아이 키우는 사람, 기운 없는 날 버전 + 무료 도움(멕시코 Línea de la Vida 800 911 2000 등)

**본문 (하루 1쪽, 모든 날 같은 구조)**
- Día N de 30 진행 막대 → 주제 → 오늘의 문구(ES/EN) → 오늘의 규칙 이름 → 짧은 글(80~120단어) → 오늘의 한 걸음(5분) → 체크칸 → Lo que noté: ____
- 1주 **Soltar**(내려놓기) 1~7일
- 2주 **Cuidarte**(나를 돌보기) 8~15일
- 15일 뒤 **Carta de la mitad**(중간 편지: "바로 여기가 승부처")
- 3주 **Atreverte**(용기 내기) 16~22일
- 4주 **Quedarte contigo**(나와 함께 있기) 23~30일

**마무리**
- 점수표 다시 매기기 (첫 쪽과 비교: "열정이 아니라 증거")
- **Las cinco que se quedan** — 효과 있었던 5가지를 골라 뒤쪽 카드에 적기

**뒷부분 (구분 쪽마다 한 줄 문구)**
- 방법 한 쪽 요약
- 냉장고용 30칸 체크 시트
- 보너스: ① 7일 빠른 시작판 ② 인쇄용 문구 카드 12장 ③ "1년 뒤의 나에게" 편지지
- 작은 글씨: CARTAVIVA는 브랜드이며 사람이 아님, 이 책이 아닌 것, 무료 도움 연락처

### 디자인
- 색: 크림 `#F6EFE6` 바탕 · 잉크 `#2B2A33` 글씨 · 노을 코랄 `#D9735B` 강조 (앱 `preset-sunset` 계열)
- 글꼴: Playfair Display(제목·문구) + Inter(본문) — 카드와 같은 조합
- 얇은 테두리, 아래 footer "30 DÍAS PARA VOLVER A TI · CARTAVIVA", 쪽 번호
- 표지: 글자 디자인. 업그레이드 = 영주가 직접 찍은 사진 또는 Higgsfield 무료 모델 이미지 1장
- "Frases que suenan"은 표지·첫 편지·마지막 쪽에만

---

## 2. 원고

---

## Una carta de CARTAVIVA

Hola. Si tienes este diario en las manos, seguro vienes cansada, cansado, o simplemente lejos de ti. Lejos de esa versión tuya que se reía más fácil, que dormía mejor, que no pedía perdón por existir.

Primero, algo importante: no estás más perdida ni más perdido que los demás. Todos creemos que nuestro desorden es el peor. Todos nos equivocamos en eso.

Este diario no te va a pedir que cambies tu vida. Te va a pedir cinco minutos al día durante treinta días. Una frase, una regla pequeña, un paso que cabe entre el café y el camión. Nada más.

Al final no vas a ser otra persona. Vas a ser tú, pero más cerca. Y eso, créenos, se nota.

Abre la primera página cuando estés lista, cuando estés listo. Aquí te esperamos.

*Frases que suenan.*
CARTAVIVA

> **한국어 (검토용)**
> 안녕하세요. 이 다이어리를 손에 들고 있다면, 아마 지쳤거나, 아니면 그냥 나에게서 멀어진 채로 왔을 거예요. 더 쉽게 웃고, 더 잘 자고, 존재한다는 이유로 사과하지 않던 그 나에게서요.
> 먼저 중요한 이야기 하나. 당신이 다른 사람들보다 더 길을 잃은 게 아니에요. 누구나 자기 엉망이 제일 심하다고 믿어요. 그리고 다들 그 점에서 틀려요.
> 이 다이어리는 인생을 바꾸라고 하지 않아요. 30일 동안 하루 5분을 달라고 해요. 문장 하나, 작은 규칙 하나, 커피와 버스 사이에 들어가는 한 걸음. 그게 전부예요.
> 끝나도 다른 사람이 되지는 않아요. 당신 그대로인데, 더 가까워져 있을 거예요. 그리고 그건, 믿어 주세요, 티가 나요.
> 준비되면 첫 쪽을 펼치세요. 여기서 기다릴게요.
> *울리는 문구.* CARTAVIVA

---

## Por qué funciona

Los cambios grandes casi nunca empiezan grandes. Empiezan con algo tan pequeño que da pena llamarlo cambio: un vaso de agua, un cajón ordenado, un mensaje que no contestas.

Quienes estudian los hábitos suelen encontrar lo mismo: una acción corta, repetida en un momento fijo del día, se sostiene mejor que un plan enorme. Y escribir unas líneas sobre lo que sientes, aunque sean pocas, ayuda a muchas personas a ver con más claridad lo que traen dentro.

Por eso cada día de este diario tiene tres cosas: una frase para recordar, una regla con nombre para que no se te olvide, y un paso de cinco minutos que puedes hacer hoy, no algún día.

Lo que este diario **no** es: no es terapia, no es un tratamiento y no sustituye a una profesional o un profesional de la salud. Es un acompañante. Si lo que cargas es muy pesado, unas páginas más adelante, en "Hazlo tuyo", encontrarás a quién llamar, y llamar es de valientes.

> **한국어 (검토용)**
> 큰 변화는 거의 크게 시작하지 않아요. 변화라고 부르기 민망할 만큼 작은 것에서 시작해요. 물 한 잔, 정리된 서랍 하나, 답하지 않은 메시지 하나.
> 습관을 연구하는 사람들은 대체로 같은 것을 발견해요. 하루 중 정해진 때에 반복하는 짧은 행동이 거대한 계획보다 더 오래 간다는 것. 그리고 느끼는 것을 몇 줄이라도 적는 일은, 많은 사람이 마음속에 품은 것을 더 또렷하게 보도록 도와줘요.
> 그래서 이 다이어리의 하루에는 세 가지가 있어요. 기억할 문장 하나, 잊지 않도록 이름 붙인 규칙 하나, 언젠가가 아니라 오늘 할 수 있는 5분짜리 한 걸음.
> 이 다이어리가 **아닌** 것: 상담이 아니고, 치료가 아니며, 의료·정신건강 전문가를 대신하지 않아요. 곁에 있어 주는 동반자예요. 짊어진 게 너무 무겁다면, 몇 쪽 뒤 "Hazlo tuyo"에 연락할 곳이 있어요. 연락하는 건 용기 있는 일이에요.

---

## Tu punto de partida

Antes de empezar, date una calificación honesta. Nadie la va a ver. Del 1 al 10, ¿cómo estás hoy?

| | Día 1 | Día 30 |
|---|---|---|
| Energía | ___ /10 | ___ /10 |
| Calma | ___ /10 | ___ /10 |
| Cariño conmigo | ___ /10 | ___ /10 |

**Una línea para mí, dentro de 30 días:**
_______________________________________________

Fecha de hoy: ____ / ____ / ______

*La columna del Día 30 se llena al final. No hagas trampa.*

> **한국어 (검토용)**
> 시작하기 전에 솔직하게 점수를 매겨 보세요. 아무도 보지 않아요. 1부터 10까지, 오늘 나는 어떤가요?
> | | 1일차 | 30일차 |
> | 에너지 | ___/10 | ___/10 |
> | 마음의 평온 | ___/10 | ___/10 |
> | 나를 향한 다정함 | ___/10 | ___/10 |
> **30일 뒤의 나에게 한 줄:** ____
> 오늘 날짜: __/__/____
> *30일차 칸은 마지막에 채워요. 미리 채우기 없기.*

---

## Qué esperar

**Semana 1 · Soltar.** Se siente ligero, casi fácil. Disfrútalo.

**Semana 2 · Cuidarte.** Aquí viene el tambaleo. Es normal que a mitad de la semana te dé flojera, que pienses que esto no sirve o que un día se te pase. Lo sabemos y ya está planeado. No es señal de que vas mal. Es señal de que vas a la mitad.

**Semana 3 · Atreverte.** Los pasos se ponen un poco más valientes. Vas a sentir nervios. Los nervios también son energía.

**Semana 4 · Quedarte contigo.** Lo que hiciste empieza a sentirse tuyo. Aquí decides qué se queda.

> **한국어 (검토용)**
> **1주 · 내려놓기.** 가볍고, 거의 쉽게 느껴져요. 즐기세요.
> **2주 · 나를 돌보기.** 여기서 흔들려요. 주 중간쯤 귀찮아지고, 이게 무슨 소용인가 싶고, 하루를 놓치는 것도 정상이에요. 우리는 알고 있고, 이미 계획에 들어 있어요. 잘못 가고 있다는 신호가 아니라, 절반쯤 왔다는 신호예요.
> **3주 · 용기 내기.** 한 걸음이 조금 더 용감해져요. 떨릴 거예요. 떨림도 에너지예요.
> **4주 · 나와 함께 있기.** 해 온 것들이 내 것처럼 느껴지기 시작해요. 여기서 무엇을 남길지 정해요.

---

## Si un día no puedes

Va a pasar. Un día te vas a dormir sin abrir el diario. O dos. O cinco.

### La regla de la página de hoy

Cuando regreses, no empiezas de cero. No repones los días que faltaron. No haces tres páginas para compensar. Solo haces la página de hoy, la que sigue.

Las casillas vacías no son un castigo. Son un registro, no un juicio.

Este diario no se gana ni se pierde. Se vuelve a abrir.

> **한국어 (검토용)**
> 그런 날이 올 거예요. 다이어리를 펴지 않고 잠드는 날. 이틀, 아니면 닷새.
> **오늘 쪽의 규칙**
> 돌아왔을 때 처음부터 다시 시작하지 않아요. 빠진 날을 채우지 않아요. 만회하려고 세 쪽을 한꺼번에 하지 않아요. 오늘 쪽, 다음 쪽만 해요.
> 빈 체크칸은 벌이 아니에요. 기록이지, 판결이 아니에요.
> 이 다이어리는 이기거나 지는 게 아니에요. 다시 펼치는 거예요.

---

## Hazlo tuyo

Este diario se adapta a tu vida, no al revés.

- **Si trabajas de noche o por turnos:** tu "mañana" es cuando despiertas, sea la hora que sea. Haz la página al empezar tu día, no al empezar el día de los demás.
- **Si cuidas a hijas, hijos u otras personas:** cinco minutos pueden ser en el baño, en la fila de la escuela o en el semáforo. Si un paso pide silencio, hazlo en voz baja o en tu cabeza. Cuenta igual.
- **Si un día no tienes energía:** lee solo la frase. Marca la casilla. Ese día, leer es el paso.
- **Si tu cuerpo tiene límites:** cambia cualquier paso físico por uno que te funcione. Estirarte puede ser mover los hombros sentada o sentado. Caminar puede ser abrir la ventana y respirar.

**Si lo que cargas pesa demasiado.** Si te sientes sin salida, si piensas en hacerte daño o si alguien te está lastimando, no lo cargues sola ni solo. En México puedes llamar gratis las 24 horas a la **Línea de la Vida: 800 911 2000**. En otro país, marca el número de emergencias de tu zona o busca la línea de apoyo emocional gratuita de tu país. Pedir ayuda no es fallar este diario. Es el paso más valiente de todos.

> **한국어 (검토용)**
> 이 다이어리가 당신 삶에 맞추는 거지, 그 반대가 아니에요.
> - **밤이나 교대로 일한다면:** 몇 시든 깨어난 때가 당신의 "아침"이에요. 남들의 하루가 아니라 당신의 하루가 시작될 때 쪽을 펴세요.
> - **아이나 다른 사람을 돌본다면:** 5분은 화장실에서, 학교 앞 줄에서, 신호등 앞에서도 돼요. 조용해야 하는 한 걸음이면 작은 소리로, 아니면 머릿속으로 해요. 똑같이 인정이에요.
> - **기운이 없는 날이면:** 문장만 읽어요. 체크칸에 표시해요. 그날은 읽는 게 한 걸음이에요.
> - **몸에 한계가 있다면:** 몸을 쓰는 한 걸음은 맞는 것으로 바꿔요. 스트레칭은 앉아서 어깨를 움직이는 것이어도 되고, 걷기는 창문을 열고 숨 쉬는 것이어도 돼요.
> **짊어진 게 너무 무겁다면.** 출구가 없다고 느끼거나, 스스로를 해칠 생각이 들거나, 누군가 당신을 다치게 하고 있다면, 혼자 짊어지지 마세요. 멕시코에서는 24시간 무료 **Línea de la Vida: 800 911 2000**에 전화할 수 있어요. 다른 나라에서는 지역 긴급 번호나 그 나라의 무료 정서 지원 상담 전화를 찾으세요. 도움을 청하는 건 이 다이어리에 실패하는 게 아니에요. 가장 용감한 한 걸음이에요.

---
---

## Día 1

**Día 1 de 30** · [■□□□□□□□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### No tienes que cargar hoy lo que ya pesaba ayer.
> *You don't have to carry today what was already heavy yesterday.*

#### La regla de la mochila

Todos llevamos una mochila que nadie ve. Adentro hay cosas que sí son tuyas: tus sueños, tus pendientes, la gente que quieres. Pero también hay piedras que alguien más metió sin pedirte permiso. Una crítica de hace años. Una culpa que no te tocaba. La prisa de otros.

Hoy no vas a vaciarla toda. Nadie suelta todo en un día, y está bien. Hoy solo vas a abrirla y mirar qué hay.

La regla de la mochila es sencilla: si no es tuyo, no lo cargues más allá de esta página.

*We all carry a backpack no one can see. Some of what's inside is yours. Some are stones someone else put there. Today you won't empty it. You'll just open it and look. The rule: if it isn't yours, don't carry it past this page.*

#### El paso de hoy (5 minutos)

Escribe tres cosas que llevas cargando esta semana. Junto a cada una, marca si es tuya o no. Luego tacha una que no sea tuya. Solo una.

| Lo que cargo | Mía | No es mía |
|---|---|---|
| 1. ________________ | ▢ | ▢ |
| 2. ________________ | ▢ | ▢ |
| 3. ________________ | ▢ | ▢ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **1일차 · 1주 내려놓기**
> **문구:** 어제 이미 무거웠던 걸 오늘까지 들고 갈 필요는 없어.
> **가방의 규칙**
> 누구나 아무도 못 보는 가방을 메고 다녀요. 그 안에는 정말 내 것도 있어요. 꿈, 해야 할 일, 사랑하는 사람들. 하지만 누가 허락도 없이 넣어 둔 돌도 있어요. 몇 년 전에 들은 비난. 내 몫이 아니었던 죄책감. 남들의 조급함.
> 오늘 다 비우지는 않을 거예요. 하루에 전부 내려놓는 사람은 없고, 그래도 괜찮아요. 오늘은 가방을 열고 뭐가 있는지 보기만 해요.
> 가방의 규칙은 간단해요. 내 것이 아니면 이 쪽 너머로 들고 가지 않는다.
> **오늘의 한 걸음 (5분):** 이번 주에 짊어지고 있는 것 세 가지를 적어요. 각각 옆에 내 것인지 아닌지 표시해요. 그리고 내 것이 아닌 것 하나를 지워요. 딱 하나만.
> 표: 내가 짊어진 것 / 내 것 / 내 것 아님 · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 2

**Día 2 de 30** · [■■□□□□□□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### Lo que no pudiste controlar no fue tu culpa.
> *What you couldn't control was never your fault.*

#### La regla del puño abierto

Hay cosas que repasas en la noche como si pudieras cambiarlas: lo que dijo tu jefe, el camión que se fue, la persona que decidió irse. Las aprietas tan fuerte que te duele la mano y ni te das cuenta.

Pero apretar no es lo mismo que sostener. Lo que no dependía de ti no se arregla con más fuerza. Se suelta abriendo la mano.

La regla del puño abierto: si no lo podías controlar, deja de pagarlo con tu sueño.

*Some things you replay at night as if you could change them. Squeezing isn't the same as holding. What wasn't up to you doesn't get fixed with more force. Open your hand.*

#### El paso de hoy (5 minutos)

Cierra el puño con fuerza y cuenta hasta diez. Mientras, piensa en una cosa que no pudiste controlar. Abre la mano despacio. Escríbela aquí y, al lado, escribe: "No dependía de mí."

Lo que no controlé: ___________________________ · No dependía de mí.

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **2일차 · 1주 내려놓기**
> **문구:** 네가 어쩔 수 없었던 일은 네 잘못이 아니었어.
> **편 주먹의 규칙**
> 밤마다 바꿀 수 있을 것처럼 되감는 일들이 있어요. 상사가 한 말, 놓친 버스, 떠나기로 한 사람. 너무 세게 쥐고 있어서 손이 아픈데도 몰라요.
> 하지만 꽉 쥐는 것과 붙드는 건 달라요. 내 손에 달려 있지 않던 일은 힘을 더 준다고 해결되지 않아요. 손을 펴야 놓여요.
> 편 주먹의 규칙: 어쩔 수 없었던 일이라면, 더는 그 값을 잠으로 치르지 않는다.
> **오늘의 한 걸음 (5분):** 주먹을 꽉 쥐고 열까지 세요. 그동안 내가 어쩔 수 없었던 일 하나를 떠올려요. 손을 천천히 펴요. 그 일을 여기 적고, 옆에 "내 손에 달린 일이 아니었다"라고 써요.
> ▢ 완료 · 오늘 느낀 것: ____

---

## Día 3

**Día 3 de 30** · [■■■□□□□□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### Decir no también es una forma de decirte sí.
> *Saying no is also a way of saying yes to yourself.*

#### La regla del no amable

¿Cuántas veces dijiste "sí, claro" y por dentro gritaste "no"? Al favor de último minuto. A la fiesta a la que no querías ir. Al "¿me cubres el turno?" del domingo.

Cada sí que no sentías te costó algo: horas, descanso, paciencia. Un no dicho con cariño no te hace mala persona. Te hace una persona con límites, que es distinto.

La regla del no amable: puedes decir que no sin dar diez explicaciones. Una basta.

*Every yes you didn't mean cost you something. A kind no doesn't make you a bad person. It makes you a person with limits. One explanation is enough.*

#### El paso de hoy (5 minutos)

Piensa en un sí que diste esta semana y que no querías dar. Escribe cómo sonaría un no amable, en una sola frase. Léela en voz alta una vez. No tienes que mandarla hoy. Solo practicarla.

Mi no amable: "_____________________________________________"

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **3일차 · 1주 내려놓기**
> **문구:** "아니"라고 말하는 것도 나에게 "응"이라고 말하는 방법이야.
> **다정한 거절의 규칙**
> 속으로는 "싫어"를 외치면서 "응, 당연하지"라고 한 적이 몇 번이었나요? 막판에 부탁받은 일. 가기 싫었던 파티. 일요일의 "근무 좀 대신해 줄래?"
> 마음에 없던 "응"마다 뭔가를 치렀어요. 시간, 휴식, 인내심. 다정하게 말한 "아니"가 당신을 나쁜 사람으로 만들지 않아요. 선이 있는 사람으로 만들죠. 그건 달라요.
> 다정한 거절의 규칙: 열 가지 변명 없이도 거절할 수 있다. 하나면 충분하다.
> **오늘의 한 걸음 (5분):** 이번 주에 하기 싫었는데 한 "응" 하나를 떠올려요. 다정한 거절이 어떻게 들릴지 한 문장으로 적어요. 소리 내어 한 번 읽어요. 오늘 보내지 않아도 돼요. 연습만 해요.
> 나의 다정한 거절: "____" · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 4

**Día 4 de 30** · [■■■■□□□□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### Hay mensajes que no necesitan respuesta, solo silencio.
> *Some messages don't need an answer, only silence.*

#### La regla del chat archivado

Hay un chat que abres y se te aprieta el pecho. Tal vez es un grupo donde todos opinan de tu vida. Tal vez es una persona que solo escribe para pedir o para reclamar. Lo revisas diez veces al día, aunque nadie te haya escrito.

No tienes que bloquear a nadie ni hacer un drama. Solo bajarle el volumen un rato.

La regla del chat archivado: lo que te quita la paz puede esperar un día en una carpeta.

*There's a chat that tightens your chest every time you open it. You don't have to block anyone or make a scene. Just turn the volume down. What steals your peace can wait a day in a folder.*

#### El paso de hoy (5 minutos)

Elige un chat que te pese. Archívalo o siléncialo por 24 horas. Escribe aquí cómo te sentiste antes de hacerlo y cómo te sientes más tarde, cuando te acuerdes.

| Antes | Más tarde |
|---|---|
| ____________ | ____________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **4일차 · 1주 내려놓기**
> **문구:** 어떤 메시지는 답이 아니라 침묵이 필요해.
> **보관한 채팅방의 규칙**
> 열 때마다 가슴이 조여 오는 채팅방이 있어요. 모두가 내 인생에 한마디씩 하는 단톡방일 수도 있고, 부탁하거나 따질 때만 연락하는 사람일 수도 있어요. 아무도 안 썼는데도 하루에 열 번씩 확인해요.
> 누구를 차단하거나 소란을 피울 필요는 없어요. 잠시 볼륨만 낮추면 돼요.
> 보관한 채팅방의 규칙: 내 평온을 빼앗는 건 하루쯤 폴더 안에서 기다려도 된다.
> **오늘의 한 걸음 (5분):** 무겁게 느껴지는 채팅방 하나를 골라요. 24시간 동안 보관하거나 알림을 꺼요. 하기 전 기분과, 나중에 생각났을 때의 기분을 여기 적어요.
> 표: 전 / 나중에 · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 5

**Día 5 de 30** · [■■■■■□□□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### Lo que fuiste te trajo hasta aquí, pero no tiene que seguir contigo.
> *Who you were brought you here, but doesn't have to stay with you.*

#### La regla de la foto vieja

Seguro tienes una foto donde casi no te reconoces. Otro peinado, otra ropa, otra manera de sonreír. Esa persona aguantó cosas que hoy ya no tienes que aguantar. Tomó decisiones con lo que sabía entonces.

No hace falta odiarla ni defenderla. Hace falta darle las gracias y dejarla descansar en la foto.

La regla de la foto vieja: tu versión de antes merece gratitud, no el volante.

*That old photo where you barely recognize yourself: that person got you through things you no longer have to carry. Thank them, and let them rest in the picture. Your old self deserves gratitude, not the steering wheel.*

#### El paso de hoy (5 minutos)

Busca una foto tuya de hace algunos años, en el celular o en papel. Mírala un minuto. Luego escribe tres líneas a esa persona: una para darle las gracias, una para perdonarle algo y una para despedirte.

Gracias por: ________________________
Te perdono: ________________________
Ya puedes descansar de: ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **5일차 · 1주 내려놓기**
> **문구:** 예전의 너는 너를 여기까지 데려왔지만, 계속 함께 갈 필요는 없어.
> **옛날 사진의 규칙**
> 나인지 알아보기 힘든 사진이 분명 한 장쯤 있을 거예요. 다른 머리, 다른 옷, 다른 웃음. 그 사람은 지금의 당신은 더 이상 견디지 않아도 되는 일들을 견뎠어요. 그때 알던 만큼으로 결정을 내렸고요.
> 그 사람을 미워할 필요도, 변호할 필요도 없어요. 고맙다고 말하고 사진 속에서 쉬게 해 주면 돼요.
> 옛날 사진의 규칙: 예전의 나는 고마움을 받을 자격이 있지, 운전대를 잡을 자격이 있는 건 아니다.
> **오늘의 한 걸음 (5분):** 몇 년 전 내 사진 한 장을 휴대폰이나 종이로 찾아요. 1분 동안 바라봐요. 그리고 그 사람에게 세 줄을 써요. 고맙다는 한 줄, 무언가를 용서한다는 한 줄, 작별 한 줄.
> 고마워: ____ / 용서할게: ____ / 이제 ____에서 쉬어도 돼. · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 6

**Día 6 de 30** · [■■■■■■□□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### Ordenar un cajón también es ordenar un poco el alma.
> *Tidying a drawer is also tidying a little of your soul.*

#### La regla del cajón

Todos tenemos ese cajón. El de las ligas, las pilas que quién sabe si sirven, las llaves de una casa donde ya no vives, los cables de un celular que ya no existe. Lo abres, lo cierras rápido y finges que no lo viste.

Hoy no vas a ordenar la casa. Vas a ordenar un cajón. Uno. Cuando algo pequeño queda en su lugar, la cabeza también respira.

La regla del cajón: empieza por lo que cabe en tus manos.

*Everyone has that drawer. Today you won't clean the house. Just one drawer. When something small finds its place, your mind breathes too. Start with what fits in your hands.*

#### El paso de hoy (5 minutos)

Pon un temporizador de cinco minutos. Vacía un cajón sobre la mesa. Tira o regala lo que ya no sirve. Regresa solo lo que sí. Cuando suene la alarma, para, aunque no hayas terminado.

Lo que salió del cajón: ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **6일차 · 1주 내려놓기**
> **문구:** 서랍 하나를 정리하는 건 마음을 조금 정리하는 일이기도 해.
> **서랍의 규칙**
> 누구에게나 그 서랍이 있어요. 고무줄, 되는지 안 되는지 모를 건전지, 이제 살지 않는 집 열쇠, 이제 없는 휴대폰의 충전 케이블. 열었다가 얼른 닫고 못 본 척해요.
> 오늘은 집을 정리하지 않아요. 서랍 하나를 정리해요. 딱 하나. 작은 것 하나가 제자리를 찾으면 머리도 숨을 쉬어요.
> 서랍의 규칙: 두 손에 들어오는 것부터 시작한다.
> **오늘의 한 걸음 (5분):** 5분 타이머를 맞춰요. 서랍 하나를 탁자 위에 쏟아요. 쓸모없는 건 버리거나 나눠요. 필요한 것만 다시 넣어요. 알람이 울리면 다 못 끝냈어도 멈춰요.
> 서랍에서 나간 것: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 7

**Día 7 de 30** · [■■■■■■■□□□□□□□□□□□□□□□□□□□□□□□]
**Semana 1 · Soltar**

> ### Esta semana soltaste más de lo que crees.
> *This week you let go of more than you think.*

#### La regla del recuento

Una semana. Tal vez no te sientes distinta ni distinto. Es normal: lo que se suelta no hace ruido. No hay aplausos cuando dejas de cargar una piedra. Solo, un día, la espalda duele un poco menos.

Por eso hoy no hay nada nuevo que hacer. Hoy toca mirar hacia atrás y contar.

La regla del recuento: lo que no anotas, lo olvidas. Lo que anotas, lo ves.

*Letting go makes no noise. No one claps when you set a stone down. One day your back just hurts a little less. Today, look back and count. What you write down, you can see.*

#### El paso de hoy (5 minutos)

Relee tus notas de los días 1 al 6. Encierra en un círculo la que más te movió. Luego completa:

Lo más ligero que solté esta semana: ________________________
Algo que todavía pesa (y está bien): ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **7일차 · 1주 내려놓기**
> **문구:** 이번 주에 너는 생각보다 많이 내려놓았어.
> **되짚기의 규칙**
> 일주일. 어쩌면 달라진 게 없다고 느낄지도 몰라요. 정상이에요. 내려놓는 건 소리가 나지 않아요. 돌 하나를 내려놓았다고 박수 치는 사람은 없어요. 그저 어느 날, 등이 조금 덜 아플 뿐이에요.
> 그래서 오늘은 새로 할 게 없어요. 오늘은 뒤를 돌아보고 세어 보는 날이에요.
> 되짚기의 규칙: 적지 않은 건 잊는다. 적은 건 보인다.
> **오늘의 한 걸음 (5분):** 1~6일차 메모를 다시 읽어요. 가장 마음이 움직였던 것에 동그라미를 쳐요. 그리고 채워요.
> 이번 주에 내려놓은 가장 가벼운 것: ____ / 아직 무거운 것(그래도 괜찮아): ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 8

**Día 8 de 30** · [■■■■■■■■□□□□□□□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Un vaso de agua tomado despacio también es cuidarte.
> *A glass of water, slowly, is also self-care.*

#### La regla del primer vaso

Ya soltaste. Ahora toca cuidar lo que se quedó, y eso empieza por lo más básico. Muchas mañanas arrancan igual: abres los ojos, agarras el celular y en un minuto ya estás en la vida de otros, en las noticias, en los pendientes.

¿Y si el primer gesto del día fuera para ti? Algo tan simple que no hay pretexto: un vaso de agua, sentada o sentado, sin pantalla.

La regla del primer vaso: antes del celular, tú.

*Many mornings start the same: eyes open, phone in hand, other people's lives in a minute. What if the first gesture of the day were for you? A glass of water, sitting down, no screen. Before the phone, you.*

#### El paso de hoy (5 minutos)

Si todavía no te has tomado el primer vaso de hoy, hazlo ahora: deja el celular donde está, sírvete un vaso de agua, siéntate y tómalo despacio, mirando por la ventana o a la pared, da igual. Luego deja el vaso listo junto a la cama para mañana.

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **8일차 · 2주 나를 돌보기**
> **문구:** 천천히 마시는 물 한 잔도 나를 돌보는 일이야.
> **첫 잔의 규칙**
> 내려놓았으니, 이제 남은 걸 돌볼 차례예요. 그건 가장 기본적인 것부터 시작해요. 많은 아침이 똑같이 시작돼요. 눈을 뜨고, 휴대폰을 집고, 1분 만에 남의 삶과 뉴스와 할 일 속에 들어가 있어요.
> 하루의 첫 몸짓이 나를 위한 거라면 어떨까요? 핑계가 없을 만큼 단순한 것. 앉아서, 화면 없이, 물 한 잔.
> 첫 잔의 규칙: 휴대폰보다 먼저, 나.
> **오늘의 한 걸음 (5분):** 오늘 첫 잔을 아직 안 마셨다면 지금 해요. 휴대폰은 그대로 두고, 물을 한 잔 따라 앉아서 천천히 마셔요. 창밖을 보든 벽을 보든 상관없어요. 그리고 내일을 위해 침대 옆에 컵을 준비해 둬요.
> ▢ 완료 · 오늘 느낀 것: ____

---

## Día 9

**Día 9 de 30** · [■■■■■■■■■□□□□□□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Tu cuerpo te ha cargado todo este tiempo. Dale las gracias.
> *Your body has carried you all this time. Thank it.*

#### La regla de la casa

Le exigimos mucho al cuerpo y casi nunca le hablamos bonito. Lo regañamos frente al espejo, lo ignoramos cuando pide descanso, lo apuramos por las escaleras del metro.

Y aun así, ahí sigue. Tus piernas te llevaron a todos lados. Tus manos cargaron bolsas, bebés, cajas, tristezas. Tu espalda aguantó jornadas que no debieron ser tan largas.

La regla de la casa: el cuerpo donde vives no es un proyecto, es tu casa. A la casa se le cuida.

*We ask so much of our bodies and rarely speak kindly to them. Still, they keep going. The body you live in isn't a project, it's your home. You take care of your home.*

#### El paso de hoy (5 minutos)

Estírate cinco minutos como te salga: brazos arriba, cuello de lado a lado, espalda hacia adelante. Mientras, elige tres partes de tu cuerpo y dales las gracias a cada una por algo concreto.

Gracias, ____________, por ________________________
Gracias, ____________, por ________________________
Gracias, ____________, por ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **9일차 · 2주 나를 돌보기**
> **문구:** 네 몸은 지금까지 내내 너를 업고 왔어. 고맙다고 말해 줘.
> **집의 규칙**
> 우리는 몸에게 많은 걸 요구하면서 다정하게 말을 거는 일은 거의 없어요. 거울 앞에서 혼내고, 쉬자고 할 때 무시하고, 지하철 계단에서 재촉해요.
> 그런데도 몸은 여전히 거기 있어요. 다리는 당신을 어디든 데려갔어요. 손은 장바구니, 아기, 상자, 슬픔을 들었어요. 등은 그렇게 길지 말았어야 할 하루들을 버텼어요.
> 집의 규칙: 내가 사는 몸은 프로젝트가 아니라 집이다. 집은 돌보는 것이다.
> **오늘의 한 걸음 (5분):** 되는 대로 5분 스트레칭을 해요. 팔을 위로, 목을 좌우로, 등을 앞으로. 그동안 몸의 세 부분을 골라 각각 구체적인 무언가에 대해 고맙다고 말해요.
> 고마워, ____, ____해 줘서 (×3) · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 10

**Día 10 de 30** · [■■■■■■■■■■□□□□□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Apagar la pantalla temprano es regalarte la noche.
> *Turning off the screen early is giving yourself the night.*

#### La regla de la puerta cerrada

"Nada más un video." Y de pronto es la una de la mañana, tienes los ojos ardiendo y sabes de memoria la vida de alguien que ni conoces. Al día siguiente, el despertador suena como un castigo.

La noche también es tuya, pero solo si la reclamas. No hace falta una rutina perfecta con velas y té. Basta con que el celular duerma en otro cuarto.

La regla de la puerta cerrada: tu cama es para ti, no para tus notificaciones.

*"Just one video," and suddenly it's 1 a.m. The night is yours too, but only if you claim it. You don't need a perfect routine. Just let your phone sleep in another room. Your bed is for you, not your notifications.*

#### El paso de hoy (5 minutos)

Esta noche, treinta minutos antes de dormir, deja el celular cargando fuera de tu cuarto (o lo más lejos posible de tu cama). Si lo usas como despertador, pon la alarma y voltéalo boca abajo. Mañana anota más o menos a qué hora te dormiste.

Hora en que dejé el celular: ______ · Hora en que me dormí: ______

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **10일차 · 2주 나를 돌보기**
> **문구:** 화면을 일찍 끄는 건 나에게 밤을 선물하는 일이야.
> **닫힌 문의 규칙**
> "영상 하나만." 그러다 갑자기 새벽 1시, 눈은 따갑고, 알지도 못하는 사람의 일상을 줄줄 외우고 있어요. 다음 날 알람은 벌처럼 울려요.
> 밤도 당신 것이에요. 하지만 되찾아야만 그래요. 초와 차가 있는 완벽한 루틴은 필요 없어요. 휴대폰이 다른 방에서 자기만 하면 돼요.
> 닫힌 문의 규칙: 내 침대는 나를 위한 곳이지, 알림을 위한 곳이 아니다.
> **오늘의 한 걸음 (5분):** 오늘 밤 자기 30분 전에 휴대폰을 방 밖에서(아니면 침대에서 최대한 멀리) 충전해요. 알람으로 쓴다면 알람을 맞추고 화면을 뒤집어 둬요. 내일 대략 몇 시에 잠들었는지 적어요.
> 휴대폰을 둔 시각: ____ · 잠든 시각: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 11

**Día 11 de 30** · [■■■■■■■■■■■□□□□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Si no se lo dirías a quien quieres, no te lo digas a ti.
> *If you wouldn't say it to someone you love, don't say it to yourself.*

#### La regla del espejo amable

Se te cae el café y sale solita: "Qué torpe eres." Llegas tarde: "Siempre lo arruinas." Te ves en una foto: mejor ni repetir lo que piensas.

Ahora imagina que tu mejor amiga, tu hermano o tu sobrina se tira el café. ¿Le dirías eso? Claro que no. Le dirías "no pasa nada, ¿te quemaste?"

La regla del espejo amable: la voz que usas contigo tiene que pasar el mismo filtro que la que usas con quien quieres.

*You spill your coffee and it comes out on its own: "So clumsy." Would you say that to your best friend? Of course not. The voice you use with yourself should pass the same filter as the one you use with people you love.*

#### El paso de hoy (5 minutos)

Escribe una frase dura que te hayas dicho esta semana. Debajo, reescríbela como se la dirías a alguien que quieres. Lee la segunda en voz alta.

Lo que me dije: ________________________________________
Lo que me merezco oír: ________________________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **11일차 · 2주 나를 돌보기**
> **문구:** 사랑하는 사람에게 하지 않을 말이라면, 나에게도 하지 마.
> **다정한 거울의 규칙**
> 커피를 쏟으면 저절로 나와요. "진짜 칠칠맞아." 늦으면: "나는 맨날 망쳐." 사진 속 나를 보면: 무슨 생각을 했는지 다시 말하지도 말아요.
> 이제 가장 친한 친구나 동생이나 조카가 커피를 쏟았다고 상상해 봐요. 그렇게 말할 건가요? 당연히 아니죠. "괜찮아, 안 데었어?"라고 하겠죠.
> 다정한 거울의 규칙: 나에게 쓰는 목소리도 사랑하는 사람에게 쓰는 목소리와 같은 필터를 통과해야 한다.
> **오늘의 한 걸음 (5분):** 이번 주에 나에게 한 모진 말 하나를 적어요. 그 아래에 사랑하는 사람에게 하듯 다시 써요. 두 번째 문장을 소리 내어 읽어요.
> 나에게 한 말: ____ / 내가 들어야 할 말: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 12

**Día 12 de 30** · [■■■■■■■■■■■■□□□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Comer sin prisa es otra forma de estar presente.
> *Eating without hurry is another way of being present.*

#### La regla del plato sin pantalla

Comemos parados, en el escritorio, en el camión, con una mano en la torta y otra en el celular. Al final del día no te acuerdas de qué comiste, solo de que comiste.

Tu abuela tenía razón en algo: la comida se sienta. No por etiqueta, sino porque comer también es un momento, y los momentos se viven mejor cuando les pones atención.

La regla del plato sin pantalla: una comida al día merece toda tu atención.

*We eat standing up, at the desk, on the bus, one hand on the food and one on the phone. Eating is also a moment, and moments are lived better with attention. One meal a day deserves all of yours.*

#### El paso de hoy (5 minutos)

En una comida de hoy, guarda el celular y apaga la tele. Las primeras cinco mordidas, cómelas despacio: fíjate en el sabor, la temperatura, la textura. Después come como quieras.

Qué comí: ________________________ · Un sabor que noté: ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **12일차 · 2주 나를 돌보기**
> **문구:** 서두르지 않고 먹는 것도 지금 여기에 있는 또 하나의 방법이야.
> **화면 없는 접시의 규칙**
> 우리는 서서, 책상에서, 버스에서, 한 손엔 토르타, 한 손엔 휴대폰을 들고 먹어요. 하루가 끝나면 뭘 먹었는지는 기억 안 나고, 먹었다는 것만 기억나요.
> 할머니 말씀이 하나는 맞았어요. 밥은 앉아서 먹는 거라고. 예의 때문이 아니라, 먹는 것도 하나의 순간이고 순간은 주의를 기울일 때 더 잘 살아지니까요.
> 화면 없는 접시의 규칙: 하루 한 끼는 내 온전한 주의를 받을 자격이 있다.
> **오늘의 한 걸음 (5분):** 오늘 한 끼는 휴대폰을 넣고 TV를 꺼요. 처음 다섯 입은 천천히 먹어요. 맛, 온도, 식감을 느껴요. 그다음엔 원하는 대로 먹어요.
> 먹은 것: ____ · 느낀 맛 하나: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 13

**Día 13 de 30** · [■■■■■■■■■■■■■□□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Pedir ayuda no te quita fuerza, te quita peso.
> *Asking for help doesn't take away your strength, it takes away weight.*

#### La regla de la mano levantada

Te enseñaron que pedir es molestar. Que la gente fuerte puede con todo. Así que cargas el súper, la tarea, la mudanza y el mal día sin decirle a nadie.

Pero pedir no es rendirte. Es tratar a los demás como tú tratas a quien quieres: dejándolos ayudarte. A la mayoría de la gente le gusta que la necesiten, aunque sea para algo pequeño.

La regla de la mano levantada: si algo pesa, se vale levantar la mano antes de que se te caiga.

*You were taught that asking is bothering. But asking isn't giving up. Most people like being needed, even for something small. If something is heavy, it's okay to raise your hand before you drop it.*

#### El paso de hoy (5 minutos)

Pídele a una persona una cosa pequeña hoy. Que te pase un dato, que te acompañe a un trámite, que te escuche diez minutos, que te recoja algo. Escribe qué pediste y qué pasó.

A quién le pedí: ____________ · Qué le pedí: ________________________
Qué pasó: ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **13일차 · 2주 나를 돌보기**
> **문구:** 도움을 청한다고 힘이 빠지지 않아. 짐이 덜어질 뿐이야.
> **든 손의 규칙**
> 부탁은 민폐라고 배웠어요. 강한 사람은 혼자 할 수 있다고. 그래서 장 본 짐도, 과제도, 이사도, 힘든 하루도 아무에게 말하지 않고 들고 다녀요.
> 하지만 부탁하는 건 포기가 아니에요. 사랑하는 사람을 대하듯 남을 대하는 거예요. 나를 도울 기회를 주면서요. 대부분의 사람은 누군가 자기를 필요로 하는 걸 좋아해요. 작은 일이라도요.
> 든 손의 규칙: 무거우면, 떨어뜨리기 전에 손을 들어도 된다.
> **오늘의 한 걸음 (5분):** 오늘 한 사람에게 작은 것 하나를 부탁해요. 정보 하나 알려 달라기, 서류 일에 같이 가 달라기, 10분 들어 달라기, 뭔가 대신 받아 달라기. 무엇을 부탁했고 어떻게 됐는지 적어요.
> 누구에게: ____ · 무엇을: ____ · 어떻게 됐나: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 14

**Día 14 de 30** · [■■■■■■■■■■■■■■□□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Un rato sin hacer nada también cuenta como hacer algo por ti.
> *A little while of doing nothing still counts as doing something for you.*

#### La regla de los cinco minutos vacíos

Hasta descansando estás produciendo: escuchas un pódcast "para aprender", doblas ropa mientras ves la serie, contestas correos en la fila. Parece que el tiempo sin hacer nada es tiempo perdido.

No lo es. Es el tiempo en que la cabeza acomoda lo que vivió. Como dejar reposar la masa antes de hornearla.

La regla de los cinco minutos vacíos: no todo rato tiene que servir para algo. Algunos solo sirven para ti.

*Even resting, you're producing: a podcast "to learn," folding laundry during the show. Time doing nothing isn't wasted. It's when your mind settles what it lived. Not every moment has to be useful. Some are just for you.*

#### El paso de hoy (5 minutos)

Pon un temporizador de cinco minutos. Siéntate o acuéstate donde estés. Sin celular, sin música, sin libro. Mira el techo, la ventana o cierra los ojos. Si te aburres, perfecto: eso también es parte.

Lo que pasó por mi cabeza: ________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **14일차 · 2주 나를 돌보기**
> **문구:** 아무것도 안 하는 잠깐도 나를 위해 뭔가를 하는 거야.
> **빈 5분의 규칙**
> 쉬면서도 뭔가를 생산하고 있어요. "배우려고" 팟캐스트를 듣고, 드라마를 보며 빨래를 개고, 줄 서서 메일에 답해요. 아무것도 안 하는 시간은 버린 시간 같아요.
> 아니에요. 머리가 겪은 일을 정리하는 시간이에요. 반죽을 굽기 전에 잠시 두는 것처럼요.
> 빈 5분의 규칙: 모든 시간이 쓸모 있을 필요는 없다. 어떤 시간은 그냥 나를 위한 것이다.
> **오늘의 한 걸음 (5분):** 5분 타이머를 맞춰요. 있는 곳에서 앉거나 누워요. 휴대폰도, 음악도, 책도 없이. 천장이나 창밖을 보거나 눈을 감아요. 지루하면 완벽해요. 그것도 과정이에요.
> 머릿속을 지나간 것: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Día 15

**Día 15 de 30** · [■■■■■■■■■■■■■■■□□□□□□□□□□□□□□□]
**Semana 2 · Cuidarte**

> ### Cuidarte no es un premio: es lo mínimo que mereces.
> *Taking care of yourself isn't a prize: it's the least you deserve.*

#### La regla del lunes cualquiera

Muchas veces nos cuidamos solo cuando "nos lo ganamos". Después de la quincena, después del examen, después de una semana horrible. Como si el descanso fuera un premio que hay que merecer.

Esta semana probaste cuidarte un martes cualquiera, un jueves sin nada especial. Y el mundo no se cayó.

La regla del lunes cualquiera: el cuidado no se gana. Se agenda, como cualquier otra cita importante.

*We often take care of ourselves only when we've "earned it." This week you tried it on an ordinary Tuesday, and the world didn't fall apart. Care isn't earned. It's scheduled, like any other important appointment.*

#### El paso de hoy (5 minutos)

Repasa los días 8 al 14. Elige un cuidado que quieras quedarte. Escríbelo abajo con un día y una hora fijos de la semana, como si fuera una cita.

Mi cuidado fijo: ________________________ · Día: ________ · Hora: ______

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **15일차 · 2주 나를 돌보기**
> **문구:** 나를 돌보는 건 상이 아니야. 내가 받아야 할 최소한이야.
> **아무 월요일의 규칙**
> 우리는 자주 "그럴 자격이 생겼을 때"만 나를 돌봐요. 월급날 뒤에, 시험 뒤에, 끔찍한 한 주 뒤에. 쉬는 게 자격을 따야 받는 상인 것처럼요.
> 이번 주엔 아무 화요일, 특별할 것 없는 목요일에 나를 돌봐 봤어요. 그리고 세상은 무너지지 않았어요.
> 아무 월요일의 규칙: 돌봄은 따내는 게 아니다. 다른 중요한 약속처럼 일정에 넣는 것이다.
> **오늘의 한 걸음 (5분):** 8~14일차를 다시 훑어봐요. 남기고 싶은 돌봄 하나를 골라요. 약속처럼 요일과 시간을 정해서 아래에 적어요.
> 나의 고정 돌봄: ____ · 요일: ____ · 시간: ____ · ▢ 완료 · 오늘 느낀 것: ____

---

## Carta de la mitad

Llegaste a la mitad. Y queremos decirte algo con todas sus letras: **este momento es todo el juego.**

Aquí es donde casi todo el mundo deja los diarios, los planes, los propósitos de enero. No porque no sirvan, sino porque la emoción del principio ya se fue y los resultados todavía no se ven del todo. Es el tramo más silencioso del camino.

Si te saltaste días, no importa. Si algún paso te pareció tonto, tampoco. Lo único que cuenta ahora es que estás aquí, leyendo esto, y no en otro lado.

Revisa la página del Día 1. Mira la letra con la que escribiste. Ya no eres exactamente esa persona. Estás quince días más cerca.

Lo que viene pide un poquito más de valor. Vas a poder.

CARTAVIVA

> **한국어 (검토용)**
> **중간 편지**
> 절반까지 왔어요. 그리고 또박또박 말하고 싶은 게 있어요. **바로 지금 이 순간이 승부처예요.**
> 거의 모든 사람이 다이어리도, 계획도, 새해 결심도 여기서 놓아요. 쓸모없어서가 아니라, 처음의 설렘은 사라졌는데 결과는 아직 다 보이지 않아서예요. 길에서 가장 조용한 구간이에요.
> 며칠 건너뛰었어도 괜찮아요. 어떤 한 걸음이 우스워 보였어도 괜찮아요. 지금 중요한 건 단 하나, 당신이 다른 데가 아니라 여기서 이걸 읽고 있다는 거예요.
> 1일차 쪽을 다시 봐요. 그때 쓴 글씨를 봐요. 당신은 이제 정확히 그 사람이 아니에요. 15일 더 가까워졌어요.
> 다음은 조금 더 용기가 필요해요. 할 수 있어요.
> CARTAVIVA

---

## Semana 3 · Atreverte

---

## Día 16

**Día 16 de 30** · [■■■■■■■■■■■■■■■■□□□□□□□□□□□□□□] *(PDF에서는 칸 그림으로 그림)*
**Semana 3 · Atreverte**

> ### Tu voz no estorba. También es parte de la conversación.
> *Your voice isn't in the way. It's part of the conversation.*

#### La regla de la frase en la mesa

¿Te ha pasado? Estás en la comida familiar, en la junta, en el grupo de amigos, y tienes algo que decir. Lo piensas, lo acomodas, esperas el momento. Y el momento se va. Alguien más habla. Tú te quedas con la frase en la boca, como un dulce que no te comiste.

Esta semana vamos a atrevernos, pero en chiquito. Nada de discursos. Hoy solo vas a decir una opinión en voz alta, en la mesa que te toque. Una sola. No tiene que ser brillante. Tiene que ser tuya.

La regla de la frase en la mesa: la frase que te guardas no vale menos que la que dicen los demás. Dila.

*This week is about small courage. Today, say one opinion out loud in a conversation. It doesn't need to be brilliant. It needs to be yours.*

#### El paso de hoy (5 minutos)

Antes de terminar el día, di en voz alta una opinión que normalmente te guardarías: qué película quieres ver, qué te pareció una idea, dónde quieres comer. Después escribe cómo se sintió.

| Lo que dije | Dónde | Cómo me sentí |
|---|---|---|
| ____________ | ________ | ________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **16일차 · 3주 용기 내기**
> **문구:** 네 목소리는 방해가 아니야. 그것도 대화의 일부야.
> **식탁 위 한마디의 규칙**
> 이런 적 있죠? 가족 식사 자리, 회의, 친구 모임에서 하고 싶은 말이 생겨요. 생각하고, 다듬고, 타이밍을 기다려요. 그리고 타이밍이 지나가요. 다른 사람이 말해요. 당신은 먹지 못한 사탕처럼 말을 입에 문 채 남아요.
> 이번 주에는 용기를 내 볼 거예요. 하지만 아주 작게요. 연설은 없어요. 오늘은 당신이 앉은 식탁에서 의견 하나를 소리 내어 말해요. 딱 하나. 대단할 필요는 없어요. 당신 것이면 돼요.
> 식탁 위 한마디의 규칙: 내가 삼킨 말은 남들이 하는 말보다 가치가 덜하지 않다. 말해라.
> **오늘의 한 걸음 (5분):** 오늘이 끝나기 전에 평소라면 삼켰을 의견 하나를 소리 내어 말해요. 보고 싶은 영화, 어떤 아이디어에 대한 생각, 먹고 싶은 곳. 그리고 기분이 어땠는지 적어요. (표: 내가 한 말 / 어디서 / 기분)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 17

**Día 17 de 30** · [■■■■■■■■■■■■■■■■■□□□□□□□□□□□□□]
**Semana 3 · Atreverte**

> ### Lo que quieres también merece decirse en voz alta.
> *What you want deserves to be said out loud too.*

#### La regla del pedido exacto

¿Cuántas veces dijiste "lo que sea" cuando sí sabías lo que querías? La película, el restaurante, el lado de la cama. Decimos "me da igual" para no estorbar, y luego nos quedamos con las ganas.

Hoy vas a pedir algo exactamente como lo quieres. Algo pequeño. El café con poca azúcar. Los tacos sin cebolla. El sábado libre. Sin disculparte y sin adivinar qué prefieren los demás.

La regla del pedido exacto: si te preguntan qué quieres, contesta lo que quieres. Para eso te preguntaron.

*We say "whatever" so we don't get in the way, and then we go without. Today, ask for one small thing exactly the way you want it, without apologizing.*

#### El paso de hoy (5 minutos)

La próxima vez que alguien te pregunte qué quieres, contesta con algo concreto. Si nadie pregunta, pide tú: en la tienda, en la casa, en el chat del grupo.

| Lo que pedí | Cómo lo pedí | Qué pasó |
|---|---|---|
| ____________ | ________ | ________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **17일차 · 3주 용기 내기**
> **문구:** 네가 원하는 것도 소리 내어 말할 가치가 있어.
> **정확한 주문의 규칙**
> 원하는 게 분명히 있으면서 "아무거나"라고 한 적이 몇 번이나 될까요? 영화, 식당, 침대에서 눕는 쪽. 방해가 되기 싫어서 "상관없어"라고 하고, 나중에 아쉬워해요.
> 오늘은 뭔가를 원하는 그대로 정확하게 부탁해요. 작은 걸로요. 설탕 조금 넣은 커피. 양파 뺀 타코. 비어 있는 토요일. 미안해하지 말고, 다른 사람이 뭘 좋아할지 짐작하지도 말고요.
> 정확한 주문의 규칙: 뭘 원하냐고 물으면, 원하는 걸 대답한다. 그러라고 물어본 거니까.
> **오늘의 한 걸음 (5분):** 다음에 누가 뭘 원하냐고 물으면 구체적으로 대답해요. 아무도 안 물으면 내가 먼저 부탁해요. 가게에서, 집에서, 단톡방에서. (표: 부탁한 것 / 어떻게 말했나 / 어떻게 됐나)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 18

**Día 18 de 30** · [■■■■■■■■■■■■■■■■■■□□□□□□□□□□□□]
**Semana 3 · Atreverte**

> ### Lo nuevo da miedo solo hasta la segunda vez.
> *New things are scary only until the second time.*

#### La regla del primer intento

Piensa en la primera vez que manejaste, que cocinaste arroz, que entraste a un trabajo nuevo. Seguro te temblaban las manos. Y mírate ahora: el arroz ya ni lo piensas (bueno, casi).

El miedo a lo nuevo no avisa que algo está mal. Avisa que algo es nuevo. Nada más. La primera vez es la desconocida; la segunda ya es conocida.

Hoy haz una cosa que nunca hayas hecho. Chiquita, segura y de cinco minutos. Una ruta distinta a casa, una fruta que nunca probaste, una palabra en otro idioma, un saludo al vecino que solo conoces de vista.

La regla del primer intento: la primera vez solo tiene que pasar, no salir bien.

*Fear of something new doesn't mean something is wrong. It just means it's new. Today, do one small, safe thing you've never done before.*

#### El paso de hoy (5 minutos)

Elige tu primer intento de hoy y escríbelo antes de hacerlo. Después marca cuánto miedo daba antes y cuánto después.

| Mi primer intento | Miedo antes (0 a 10) | Miedo después (0 a 10) |
|---|---|---|
| ____________ | ____ | ____ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **18일차 · 3주 용기 내기**
> **문구:** 새로운 건 두 번째까지만 무서워.
> **첫 시도의 규칙**
> 처음 운전했을 때, 처음 밥을 지었을 때, 새 직장에 처음 들어갔을 때를 떠올려 봐요. 분명 손이 떨렸을 거예요. 그런데 지금을 봐요. 밥은 이제 생각도 안 하잖아요(뭐, 거의요).
> 새로운 것에 대한 두려움은 뭔가 잘못됐다는 신호가 아니에요. 뭔가 새롭다는 신호예요. 그뿐이에요. 첫 번째는 낯설고, 두 번째는 이미 아는 얼굴이에요.
> 오늘은 한 번도 해 본 적 없는 일을 하나 해요. 작고, 안전하고, 5분짜리로요. 집에 가는 다른 길, 처음 먹어 보는 과일, 다른 언어 단어 하나, 얼굴만 아는 이웃에게 건네는 인사.
> 첫 시도의 규칙: 첫 번째는 일어나기만 하면 된다. 잘될 필요는 없다.
> **오늘의 한 걸음 (5분):** 오늘의 첫 시도를 정하고, 하기 전에 적어요. 그리고 하기 전과 후에 두려움이 몇 점이었는지 표시해요. (표: 나의 첫 시도 / 하기 전 두려움 0~10 / 한 뒤 두려움 0~10)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 19

**Día 19 de 30** · [■■■■■■■■■■■■■■■■■■■□□□□□□□□□□□]
**Semana 3 · Atreverte**

> ### El mensaje que no mandas también dice algo.
> *The message you don't send says something too.*

#### La regla del mensaje pendiente

Todos tenemos uno. Está en borradores, o en la cabeza. Un "gracias por lo de aquella vez". Un "¿cómo sigue tu mamá?". Un "oye, me dolió lo que dijiste y quiero platicarlo". Lo escribes, lo borras, lo vuelves a escribir. Y pasan semanas.

El silencio también manda señales, solo que no las que tú quieres. A veces dice "no me importa" cuando en realidad te importa muchísimo.

Hoy manda un mensaje pendiente. No el más difícil de todos. Uno bueno, de los que acercan. Escríbelo sencillo. Mándalo. Y suelta el celular un rato.

La regla del mensaje pendiente: un mensaje sencillo enviado vale más que uno perfecto en borradores.

*Silence sends signals too, just not the ones you mean. Today, send one message you've been putting off. Not the hardest one. A kind one that brings someone closer.*

#### El paso de hoy (5 minutos)

Escribe para quién es y la primera línea. Mándalo antes de que termine el día. No tienes que esperar respuesta para marcar la casilla.

**Para:** __________________ **Primera línea:** __________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **19일차 · 3주 용기 내기**
> **문구:** 보내지 않은 메시지도 무언가를 말해.
> **미뤄 둔 메시지의 규칙**
> 누구에게나 하나쯤 있어요. 임시 저장함에 있거나, 머릿속에 있어요. "그때 고마웠어." "어머니는 좀 어떠셔?" "있잖아, 네가 한 말이 아팠어. 얘기하고 싶어." 쓰고, 지우고, 다시 써요. 그리고 몇 주가 지나가요.
> 침묵도 신호를 보내요. 다만 당신이 원하는 신호는 아니에요. 사실은 아주 많이 신경 쓰는데, "상관없어"라고 말할 때가 있어요.
> 오늘은 미뤄 둔 메시지 하나를 보내요. 제일 어려운 것 말고요. 사람을 가깝게 만드는 좋은 메시지로요. 간단하게 써요. 보내요. 그리고 잠깐 휴대폰을 내려놓아요.
> 미뤄 둔 메시지의 규칙: 보낸 간단한 메시지가 임시 저장함의 완벽한 메시지보다 낫다.
> **오늘의 한 걸음 (5분):** 누구에게 보낼지와 첫 줄을 적어요. 오늘이 끝나기 전에 보내요. 답장을 기다리지 않아도 체크해도 돼요. (받는 사람: ____ / 첫 줄: ____)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 20

**Día 20 de 30** · [■■■■■■■■■■■■■■■■■■■■□□□□□□□□□□]
**Semana 3 · Atreverte**

> ### La pregunta que no haces también se queda contigo.
> *The question you don't ask stays with you too.*

#### La regla de la pregunta en voz alta

Esa duda del trabajo que nadie te explicó. Lo que no le preguntaste al doctor porque había fila. El "¿estás bien?" que no le hiciste a alguien que quieres porque no sabías qué hacer con la respuesta.

Callarlas no las desaparece. Se quedan dando vueltas, como una mosca en la cocina.

Hoy vas a hacer una pregunta que te estabas guardando. Una sola. En voz alta o por mensaje, sin pedir perdón por preguntar. Preguntar no te hace ver menos. Te hace saber más.

La regla de la pregunta en voz alta: una pregunta hecha pesa cinco segundos; una guardada pesa semanas.

*Some questions ride with us for weeks. Today, ask one you've been holding back, out loud or by message, without apologizing for asking.*

#### El paso de hoy (5 minutos)

| Mi pregunta | A quién | Qué aprendí |
|---|---|---|
| ____________ | ________ | ________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **20일차 · 3주 용기 내기**
> **문구:** 묻지 않은 질문도 너와 함께 남아.
> **소리 내어 묻는 규칙**
> 아무도 설명해 주지 않은 그 회사 일. 줄이 길어서 의사에게 못 물어본 것. 대답을 들으면 어떻게 해야 할지 몰라서 아끼는 사람에게 못 건넨 "괜찮아?".
> 삼킨다고 질문이 사라지지 않아요. 부엌의 파리처럼 계속 맴돌아요.
> 오늘은 아껴 두던 질문 하나를 해요. 딱 하나. 소리 내어서든 메시지로든, 묻는 걸 미안해하지 말고요. 질문한다고 모자라 보이지 않아요. 더 알게 될 뿐이에요.
> 소리 내어 묻는 규칙: 한 질문은 5초 무겁고, 삼킨 질문은 몇 주 무겁다.
> **오늘의 한 걸음 (5분):** (표: 내 질문 / 누구에게 / 알게 된 것)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 21

**Día 21 de 30** · [■■■■■■■■■■■■■■■■■■■■■□□□□□□□□□]
**Semana 3 · Atreverte**

> ### Hazlo mal, pero hazlo tuyo.
> *Do it badly, but make it yours.*

#### La regla del error chiquito

El dibujo. El baile en la boda. La canción en el karaoke. El pastel para el cumpleaños. "No, yo no sé." Cuántas cosas dejaste de hacer porque no te iban a salir perfectas, y te quedaste mirando cómo otros se divierten.

Hoy vamos a hacer algo mal a propósito. Bueno, no a propósito. Pero sin miedo a que salga mal. Dibuja un gato que parezca papa. Canta en la regadera desafinando. Escribe un poema malísimo. Nadie lo va a calificar.

Lo perfecto casi nunca llega. Lo tuyo, en cambio, llega hoy.

La regla del error chiquito: lo que haces mal pero tuyo vale más que lo que no haces.

*How many things have you skipped because they wouldn't be perfect? Today, do something just for fun, without caring if it turns out badly. Perfect rarely shows up. Yours shows up today.*

#### El paso de hoy (5 minutos)

Elige una cosa creativa que "no sabes hacer" y hazla durante cinco minutos. Si es dibujo, tómale foto o hazlo en el margen. Si es canción, escribe cuál inventaste.

**Mi error chiquito de hoy:** ______________________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **21일차 · 3주 용기 내기**
> **문구:** 서툴러도 좋아. 대신 너답게 해.
> **작은 실수의 규칙**
> 그림. 결혼식 춤. 노래방 노래. 생일 케이크. "아니, 난 못 해." 완벽하게 못 할 것 같아서 안 해 버린 게 얼마나 많았는지, 그리고 다른 사람들이 즐기는 걸 바라만 봤는지.
> 오늘은 일부러 서툴게 해 볼 거예요. 음, 일부러는 아니고요. 잘 안 될까 봐 겁내지 않고요. 감자처럼 생긴 고양이를 그려요. 샤워하면서 음이탈로 노래해요. 엄청 못 쓴 시를 써요. 아무도 점수 매기지 않아요.
> 완벽한 건 거의 오지 않아요. 대신 당신다운 건 오늘 와요.
> 작은 실수의 규칙: 서툴러도 내 것인 일이, 하지 않은 일보다 값지다.
> **오늘의 한 걸음 (5분):** "할 줄 모르는" 창작 하나를 골라 5분 동안 해요. 그림이면 사진을 찍거나 여백에 그리고, 노래면 무슨 노래를 지었는지 적어요. (오늘의 작은 실수: ____)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 22

**Día 22 de 30** · [■■■■■■■■■■■■■■■■■■■■■■□□□□□□□□]
**Semana 3 · Atreverte**

> ### Ya fuiste valiente antes. Hoy solo te acuerdas.
> *You've been brave before. Today you just remember.*

#### La regla del inventario valiente

Cuando pensamos en valentía, pensamos en películas: alguien salta de un edificio, alguien salva al mundo. Pero tu valentía se ve distinta. Es el día que te mudaste por tu cuenta. La entrevista a la que fuiste con el estómago hecho nudo. La vez que dijiste "ya no" y te fuiste.

Se nos olvida. Guardamos los errores en primera fila y los actos valientes en el cajón de abajo.

Hoy cierras la semana del atrevimiento abriendo ese cajón. No vas a hacer nada nuevo. Vas a recordar lo que ya hiciste. Porque la próxima vez que dudes, esta lista va a estar aquí.

*We keep our mistakes in the front row and our brave moments in the bottom drawer. Today, write down the times you were already brave. Next time you doubt yourself, this list will be here.*

#### El paso de hoy (5 minutos)

Escribe cinco veces en tu vida en que fuiste valiente. Grandes o chiquitas. Todas cuentan.

| | Una vez que fui valiente |
|---|---|
| 1 | ______________________________ |
| 2 | ______________________________ |
| 3 | ______________________________ |
| 4 | ______________________________ |
| 5 | ______________________________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **22일차 · 3주 용기 내기**
> **문구:** 넌 이미 용감했던 적이 있어. 오늘은 그걸 기억해 내기만 하면 돼.
> **용기 목록의 규칙**
> 용기라고 하면 영화를 떠올려요. 누군가 건물에서 뛰어내리고, 누군가 세상을 구해요. 하지만 당신의 용기는 다르게 생겼어요. 혼자 이사한 날. 배가 꼬이는 채로 간 면접. "이제 그만"이라고 말하고 떠났던 날.
> 우리는 그걸 잊어요. 실수는 맨 앞줄에 두고, 용감했던 순간은 맨 아래 서랍에 넣어 두죠.
> 오늘은 그 서랍을 열면서 용기의 한 주를 마무리해요. 새로운 건 하지 않아요. 이미 한 일을 기억해 내요. 다음에 망설일 때, 이 목록이 여기 있을 거예요.
> **오늘의 한 걸음 (5분):** 살면서 용감했던 다섯 번을 적어요. 크든 작든 다 쳐요. (표: 1~5 / 내가 용감했던 한 번)
> 체크칸 · 오늘 느낀 것: ____

---

## Semana 4 · Quedarte contigo

---

## Día 23

**Día 23 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■□□□□□□□]
**Semana 4 · Quedarte contigo**

> ### Estar contigo también es buena compañía.
> *Being with yourself is good company too.*

#### La regla de la cita contigo

Última semana. Ya soltaste, ya te cuidaste, ya te atreviste. Ahora viene lo más sencillo y, a veces, lo más difícil: estar contigo, sin escapar.

Hoy tienes una cita. Contigo. Cinco minutos en un lugar que te guste: una banca del parque, la ventana de la cocina, la azotea, la parada del camión antes de que llegue. Sin celular en la mano. Sin plan.

Mira, escucha, respira. Eres buena compañía. Tal vez nunca te habías dado la oportunidad de comprobarlo.

La regla de la cita contigo: a esta cita no se llega tarde ni se cancela.

*Final week. Today, take yourself on a five-minute date somewhere you like, with your phone put away. You might find you're good company.*

#### El paso de hoy (5 minutos)

Elige el lugar y la hora. Guarda el celular. Quédate cinco minutos. Después escribe tres cosas que viste, oíste o sentiste.

**Mi lugar:** ______________

1. ____________ 2. ____________ 3. ____________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **23일차 · 4주 나와 함께 있기**
> **문구:** 나와 함께 있는 것도 좋은 동행이야.
> **나와의 약속 규칙**
> 마지막 주예요. 이미 내려놓았고, 나를 돌봤고, 용기도 냈어요. 이제 가장 간단하면서, 때로는 가장 어려운 일이 남았어요. 도망치지 않고 나와 함께 있기.
> 오늘은 약속이 있어요. 나와의 약속. 좋아하는 곳에서 5분. 공원 벤치, 부엌 창가, 옥상, 버스가 오기 전 정류장. 손에 휴대폰 없이. 계획 없이.
> 보고, 듣고, 숨 쉬어요. 당신은 좋은 동행이에요. 어쩌면 그걸 확인할 기회를 한 번도 주지 않았을지도 몰라요.
> 나와의 약속 규칙: 이 약속에는 늦지도, 취소하지도 않는다.
> **오늘의 한 걸음 (5분):** 장소와 시간을 정해요. 휴대폰은 넣어 둬요. 5분 동안 머물러요. 그리고 보고, 듣고, 느낀 것 세 가지를 적어요. (내 장소: ____)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 24

**Día 24 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■□□□□□□]
**Semana 4 · Quedarte contigo**

> ### No todo camino necesita llegar a algún lado.
> *Not every walk needs to arrive somewhere.*

#### La regla de la caminata sin destino

Casi siempre caminamos para llegar: al metro, a la oficina, a la tienda. Caminamos con prisa, con audífonos, pensando en lo que sigue. El camino es solo lo que estorba entre aquí y allá.

Hoy no. Hoy sales a caminar cinco minutos sin ir a ningún lado. Puede ser alrededor de la cuadra, en el pasillo del trabajo, en el patio. Sin música. Sin meta.

Mira hacia arriba. Busca tres cosas que nunca habías notado: una ventana pintada de azul, un árbol que se asoma por una barda, un perro que siempre está en la misma esquina. Tu calle tenía secretos. Tú también.

La regla de la caminata sin destino: a veces el camino es el lugar.

*We usually walk to get somewhere. Today, walk five minutes with no destination and no music. Look up and find three things you never noticed before.*

#### El paso de hoy (5 minutos)

| Tres cosas que nunca había visto |
|---|
| 1. ______________________________ |
| 2. ______________________________ |
| 3. ______________________________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **24일차 · 4주 나와 함께 있기**
> **문구:** 모든 길이 어딘가에 도착할 필요는 없어.
> **목적지 없는 산책의 규칙**
> 우리는 거의 언제나 도착하려고 걸어요. 지하철로, 사무실로, 가게로. 서두르면서, 이어폰을 끼고, 다음 일을 생각하면서요. 길은 여기와 저기 사이에 있는 방해물일 뿐이죠.
> 오늘은 아니에요. 오늘은 아무 데도 가지 않고 5분 동안 걸어요. 동네 한 바퀴든, 회사 복도든, 마당이든요. 음악 없이. 목표 없이.
> 고개를 들어 봐요. 한 번도 못 본 것 세 가지를 찾아요. 파란색으로 칠한 창문, 담 너머로 고개를 내민 나무, 늘 같은 모퉁이에 있는 개. 당신의 거리에는 비밀이 있었어요. 당신에게도요.
> 목적지 없는 산책의 규칙: 때로는 길 자체가 목적지다.
> **오늘의 한 걸음 (5분):** (표: 한 번도 못 봤던 것 세 가지)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 25

**Día 25 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■■□□□□□]
**Semana 4 · Quedarte contigo**

> ### Conocerte también es saber qué te hace sonreír.
> *Knowing yourself means knowing what makes you smile.*

#### La regla de las diez cosas chiquitas

Si te preguntan qué le gusta a tu persona favorita, contestas rápido: los girasoles, el pan de elote, las películas de miedo aunque luego no duerma. Pero si te preguntan qué te gusta a ti, a veces te quedas en blanco.

No es que no tengas gustos. Es que hace mucho nadie te pregunta. Ni tú.

Hoy haces tu lista. Diez cosas chiquitas que te alegran. Nada de "viajar a Japón". Cosas de un martes cualquiera: el olor a tierra mojada, la primera mordida de un mango, una cobija recién lavada. Esta lista es un mapa. Úsala los días grises.

La regla de las diez cosas chiquitas: lo que te alegra un martes cualquiera también cuenta como gusto.

*We know what our friends love, but go blank about ourselves. Today, list ten small, everyday things that make you happy. Keep it as a map for grey days.*

#### El paso de hoy (5 minutos)

| 1 a 5 | 6 a 10 |
|---|---|
| 1. ____________ | 6. ____________ |
| 2. ____________ | 7. ____________ |
| 3. ____________ | 8. ____________ |
| 4. ____________ | 9. ____________ |
| 5. ____________ | 10. ____________ |

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **25일차 · 4주 나와 함께 있기**
> **문구:** 나를 안다는 건, 나를 웃게 하는 게 뭔지 아는 거야.
> **작은 것 열 가지의 규칙**
> 제일 좋아하는 사람이 뭘 좋아하냐고 물으면 바로 대답해요. 해바라기, 옥수수빵, 보고 나면 잠 못 자도 공포 영화. 그런데 당신이 뭘 좋아하냐고 물으면, 가끔 머리가 하얘져요.
> 취향이 없는 게 아니에요. 오랫동안 아무도 묻지 않았을 뿐이에요. 당신 자신도요.
> 오늘은 나만의 목록을 만들어요. 나를 기분 좋게 하는 작은 것 열 가지. "일본 여행" 같은 건 빼고요. 평범한 화요일의 것들이요. 비 온 뒤 흙냄새, 망고 첫입, 막 빨래한 담요. 이 목록은 지도예요. 흐린 날에 써요.
> 작은 것 열 가지의 규칙: 평범한 화요일에 나를 기쁘게 하는 것도 취향이다.
> **오늘의 한 걸음 (5분):** (표: 1~5 / 6~10, 나를 웃게 하는 작은 것 열 가지)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 26

**Día 26 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■■■□□□□]
**Semana 4 · Quedarte contigo**

> ### Lo que hiciste bien hoy también cuenta, aunque nadie lo haya visto.
> *What you did well today counts, even if no one saw it.*

#### La regla del aplauso callado

Te sabes de memoria lo que te salió mal hoy. El correo que mandaste tarde, la respuesta que diste de malas. Pero si te preguntan qué hiciste bien, te quedas en blanco.

No es que no hayas hecho nada. Es que nadie te aplaudió, y aprendimos que lo que nadie aplaude no cuenta. Sí cuenta. Hiciste la comida. Contestaste con paciencia. Llegaste.

La regla del aplauso callado: antes de que termine el día, te aplaudes tú. Sin ruido. Sin público. Solo para que conste.

*You remember everything that went wrong today, and go blank on what went right. Tonight, before sleeping, name one thing you did well. No audience needed.*

#### El paso de hoy (5 minutos)

Antes de dormir, di en voz alta una cosa que hiciste bien hoy. Una. Luego escríbela aquí, aunque te parezca demasiado pequeña.

**Hoy hice bien:** ______________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **26일차 · 4주 나와 함께 있기**
> **문구:** 오늘 네가 잘한 일도, 아무도 못 봤어도 계산에 들어가.
> **조용한 박수의 규칙**
> 오늘 잘못된 일은 줄줄 외워요. 늦게 보낸 메일, 짜증 내며 한 대답. 그런데 잘한 게 뭐냐고 물으면 머리가 하얘져요.
> 아무것도 안 한 게 아니에요. 아무도 박수를 쳐 주지 않았을 뿐이에요. 그리고 우리는 박수받지 못한 건 계산에 안 들어간다고 배웠어요. 들어가요. 밥을 했어요. 참을성 있게 대답했어요. 여기까지 왔어요.
> 조용한 박수의 규칙: 하루가 끝나기 전에 내가 나에게 박수를 친다. 소리 없이, 관객 없이. 기록으로 남기기 위해서만.
> **오늘의 한 걸음 (5분):** 자기 전에 오늘 잘한 일 하나를 소리 내어 말해요. 하나만. 그리고 너무 작아 보여도 여기 적어요. (오늘 잘한 일: ____)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 27

**Día 27 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■■■■□□□]
**Semana 4 · Quedarte contigo**

> ### Cumplirte poco vale más que prometerte mucho.
> *Keeping small promises to yourself beats making big ones.*

#### La regla de la promesa pequeña

El primero de enero te prometiste el gimnasio diario, dejar el azúcar, leer un libro por semana y aprender francés. Para el quince ya ni te acordabas. Y lo peor no fue abandonar. Lo peor fue lo que te dijiste después.

La confianza en ti se construye igual que con cualquier persona: cumpliendo. Y es más fácil cumplir lo pequeño.

Hoy hazte una promesa tan chiquita que sea casi ridícula. Tender la cama. Regar la planta. Guardar los tenis en su lugar. Y cúmplela. Mañana otra vez. Así se arregla la confianza: de a poquito.

La regla de la promesa pequeña: prométete solo lo que puedes cumplir hoy, y cúmplelo.

*Self-trust is built like trust with anyone: by keeping your word. Today, make yourself a promise so small it's almost silly, and keep it.*

#### El paso de hoy (5 minutos)

**Mi promesa pequeña:** _______________________________________
**¿La cumplí hoy?** ▢ Sí ▢ Todavía no

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **27일차 · 4주 나와 함께 있기**
> **문구:** 크게 약속하는 것보다 작게 지키는 게 더 값져.
> **작은 약속의 규칙**
> 1월 1일에 매일 헬스, 설탕 끊기, 일주일에 책 한 권, 프랑스어 배우기를 약속했어요. 15일쯤엔 기억도 안 났죠. 그리고 제일 나쁜 건 그만둔 게 아니었어요. 그 뒤에 나에게 한 말이었어요.
> 나에 대한 믿음은 다른 사람과의 믿음과 똑같이 쌓여요. 지키면서요. 그리고 작은 건 지키기 쉬워요.
> 오늘은 거의 우스울 만큼 작은 약속을 해요. 이불 개기. 화분에 물 주기. 운동화 제자리에 두기. 그리고 지켜요. 내일도 또. 믿음은 이렇게 고쳐져요. 조금씩.
> 작은 약속의 규칙: 오늘 지킬 수 있는 것만 약속하고, 지킨다.
> **오늘의 한 걸음 (5분):** 나의 작은 약속: ____ / 오늘 지켰나? 예 · 아직
> 체크칸 · 오늘 느낀 것: ____

---

## Día 28

**Día 28 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■■■■■□□]
**Semana 4 · Quedarte contigo**

> ### Escoge una canción que suene a quien eres hoy.
> *Pick a song that sounds like who you are today.*

#### La regla de la canción de hoy

Hay canciones que te regresan a los quince años en tres segundos. Las de la fiesta de la prima, la del primer amor, la que sonaba en el camión de camino a la escuela. Está bonito visitarlas. Pero hoy no buscamos a quien fuiste.

Hoy buscas una canción que suene a ti ahora. A esta versión que soltó, que se cuidó, que se atrevió. Puede ser tranquila o puede ser para brincar en la cocina.

Escúchala completa. Sin hacer nada más. Sin saltarte el final. Cinco minutos para ti, con tu propia banda sonora.

La regla de la canción de hoy: tu banda sonora también se actualiza.

*Some songs take you straight back to fifteen. Today, find one that sounds like who you are now. Listen to the whole thing, doing nothing else.*

#### El paso de hoy (5 minutos)

**Mi canción de hoy:** _______________________________
**Por qué suena a mí:** _______________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **28일차 · 4주 나와 함께 있기**
> **문구:** 오늘의 너처럼 들리는 노래를 하나 골라.
> **오늘의 노래 규칙**
> 3초 만에 열다섯 살로 데려가는 노래가 있어요. 사촌 파티에서 듣던 노래, 첫사랑의 노래, 학교 가는 버스에서 흘러나오던 노래. 가끔 찾아가는 것도 좋아요. 하지만 오늘은 예전의 나를 찾는 게 아니에요.
> 오늘은 지금의 당신처럼 들리는 노래를 찾아요. 내려놓고, 나를 돌보고, 용기를 낸 이 버전의 당신이요. 잔잔한 노래도 좋고, 부엌에서 뛸 수 있는 노래도 좋아요.
> 끝까지 들어요. 다른 건 아무것도 하지 말고요. 끝부분도 건너뛰지 말고요. 나만의 배경 음악과 함께하는, 나를 위한 5분이에요.
> 오늘의 노래 규칙: 내 배경 음악도 새로 바뀐다.
> **오늘의 한 걸음 (5분):** 오늘의 노래: ____ / 왜 나 같은지: ____
> 체크칸 · 오늘 느낀 것: ____

---

## Día 29

**Día 29 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■□]
**Semana 4 · Quedarte contigo**

> ### Hoy también merece un recuerdo.
> *Today deserves a memory too.*

#### La regla de la foto sin pose

Tomamos fotos en las bodas, en las vacaciones, en los cumpleaños. Los días normales no tienen fotos. Como si no contaran. Pero casi toda tu vida pasa en días normales.

Hoy vas a tomar una foto que no sea para nadie. No para subirla. No para quedar bien. Una foto de algo que diga "así estoy ahora": tu taza de café con la huella de la mañana, la planta que sobrevivió, tus tenis gastados en la banqueta, la luz de la tarde en tu cuarto.

Es la pareja de la foto vieja del Día 5. Esta la tomas tú, hoy. Dentro de un año la vas a ver y vas a decir: ah, sí. Ahí empezó algo.

La regla de la foto sin pose: un día normal también merece quedar en la cámara.

*Normal days never get photos, but most of life happens in them. Today, take one photo just for you of something that says "this is me now." Don't post it.*

#### El paso de hoy (5 minutos)

Toma la foto. Guárdala en un álbum llamado "30 días". Escribe aquí qué fotografiaste y por qué.

**Mi foto de hoy:** ___________________________________________

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **29일차 · 4주 나와 함께 있기**
> **문구:** 오늘도 추억이 될 자격이 있어.
> **포즈 없는 사진의 규칙**
> 우리는 결혼식, 휴가, 생일에 사진을 찍어요. 평범한 날에는 사진이 없어요. 마치 그날은 치지 않는 것처럼요. 하지만 인생의 거의 전부는 평범한 날에 일어나요.
> 오늘은 누구를 위한 것도 아닌 사진을 한 장 찍어요. 올리려고도, 잘 보이려고도 아니에요. "지금 나는 이래"라고 말해 주는 무언가의 사진이요. 아침의 흔적이 남은 커피잔, 살아남은 화분, 길 위의 낡은 운동화, 방에 들어온 오후 햇살.
> 5일차의 옛날 사진과 짝이 되는 사진이에요. 이건 오늘, 당신이 찍어요. 1년 뒤에 이 사진을 보고 말할 거예요. 아, 맞아. 여기서 뭔가 시작됐지.
> 포즈 없는 사진의 규칙: 평범한 하루도 카메라에 남을 자격이 있다.
> **오늘의 한 걸음 (5분):** 사진을 찍어요. "30일"이라는 앨범에 저장해요. 무엇을 왜 찍었는지 여기에 적어요. (오늘의 사진: ____)
> 체크칸 · 오늘 느낀 것: ____

---

## Día 30

**Día 30 de 30** · [■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■]
**Semana 4 · Quedarte contigo**

> ### No volviste atrás. Volviste a ti.
> *You didn't go back. You came back to yourself.*

#### La regla de la carta de regreso

Treinta días. Tal vez marcaste todas las casillas. Tal vez marcaste la mitad. Las dos cuentan, porque estás aquí, en la última página, leyendo.

Regresa un momento al Día 1. A la mochila, a las piedras que no eran tuyas. Esa persona que abrió este diario no sabía si iba a llegar. Llegaste.

Hoy le escribes a esa persona. A la de la primera página. Cuéntale qué soltaste, qué te atreviste a hacer, qué descubriste de ti. No le prometas nada. Solo cuéntale. Y luego dale las gracias por haber empezado. Sin esa persona, no estarías aquí.

*Thirty days. Whether you ticked every box or half of them, you're here. Today, write a short letter to the person who opened this journal on Day 1. Tell them what changed. Thank them for starting.*

#### El paso de hoy (5 minutos)

**Hola, yo del Día 1:**

_____________________________________________________________
_____________________________________________________________
_____________________________________________________________
_____________________________________________________________

Gracias por empezar. Con cariño, **yo del Día 30.**

▢ **Hecho** · *Done*

**Lo que noté:** ___________________________________________

> **한국어 (검토용)**
> **30일차 · 4주 나와 함께 있기**
> **문구:** 넌 과거로 돌아간 게 아니야. 너에게 돌아온 거야.
> **돌아온 편지의 규칙**
> 30일이에요. 모든 칸에 체크했을 수도 있고, 절반만 했을 수도 있어요. 둘 다 쳐요. 당신은 지금 여기, 마지막 쪽을 읽고 있으니까요.
> 잠깐 1일차로 돌아가 봐요. 가방, 내 것이 아니었던 돌들. 이 다이어리를 처음 연 그 사람은 끝까지 올 수 있을지 몰랐어요. 당신은 왔어요.
> 오늘은 그 사람에게 편지를 써요. 첫 쪽의 그 사람에게요. 무엇을 내려놓았는지, 무엇에 용기를 냈는지, 나에 대해 무엇을 알게 됐는지 이야기해 줘요. 아무것도 약속하지 말아요. 그냥 이야기해 줘요. 그리고 시작해 줘서 고맙다고 말해요. 그 사람이 없었다면 당신은 여기 없었을 거예요.
> **오늘의 한 걸음 (5분):** "1일차의 나에게:" 빈 줄 4개 / "시작해 줘서 고마워. 사랑을 담아, 30일차의 나."
> 체크칸 · 오늘 느낀 것: ____

---

## Tu punto de llegada

Hace treinta días te calificaste en tres cosas. Ahora hazlo otra vez, sin mirar la primera página. Después compara.

| | Día 1 | Día 30 | Diferencia |
|---|---|---|---|
| Energía (1 a 10) | ____ | ____ | ____ |
| Calma (1 a 10) | ____ | ____ | ____ |
| Cariño conmigo (1 a 10) | ____ | ____ | ____ |

**Lo que escribí el Día 1 en "Una línea para mí, dentro de 30 días":** _______________
**¿Se cumplió?** _______________________________

Si un número subió, aunque sea uno, míralo bien. No es emoción del momento. No es suerte. Es lo que hiciste treinta veces. Eso no es entusiasmo, es evidencia.

Y si algún número no se movió, también está bien. Algunas cosas tardan más en notarse. Las semillas no avisan cuando empiezan.

*Re-score yourself without looking at Day 1, then compare. If a number went up, even by one, that isn't luck or mood. That's evidence. If nothing moved, some things take longer to show.*

> **한국어 (검토용)**
> **도착 지점**
> 30일 전에 세 가지 점수를 매겼어요. 첫 쪽을 보지 말고 다시 매겨 봐요. 그다음 비교해요.
> (표: 에너지 / 마음의 평온 / 나를 향한 다정함(각 1~10) · 1일차 · 30일차 · 차이)
> 1일차 "30일 뒤의 나에게 한 줄"에 쓴 말: ____ / 이루어졌나? ____
> 숫자가 하나라도 올랐다면 잘 봐요. 순간의 감정이 아니에요. 운도 아니에요. 서른 번 해낸 일이에요. 그건 열정이 아니라 증거예요.
> 그리고 어떤 숫자가 그대로여도 괜찮아요. 어떤 건 드러나는 데 더 오래 걸려요. 씨앗은 언제 싹트기 시작하는지 알려 주지 않아요.

---

## Las cinco que se quedan

El diario se acaba. Lo que funcionó, no. Repasa los treinta días y elige cinco pasos que quieras quedarte para siempre. Escríbelos en esta tarjeta. Recórtala. Pégala en el refri, en el espejo o en la funda del celular.

| | Mis cinco que se quedan | Cada cuándo |
|---|---|---|
| 1 | ______________________ | ________ |
| 2 | ______________________ | ________ |
| 3 | ______________________ | ________ |
| 4 | ______________________ | ________ |
| 5 | ______________________ | ________ |

*The journal ends. What worked doesn't have to. Pick five steps to keep, write them here, cut out the card and stick it where you'll see it.*

> **한국어 (검토용)**
> **남겨 둘 다섯 가지**
> 다이어리는 끝나요. 효과 있었던 건 끝나지 않아요. 30일을 돌아보고 평생 간직하고 싶은 한 걸음 다섯 개를 골라요. 이 카드에 적어요. 오려서 냉장고, 거울, 휴대폰 케이스에 붙여요.
> (표: 1~5 / 남겨 둘 다섯 가지 / 얼마나 자주)

---

## Para llevar contigo

*Lo que sigue no se lee una vez. Se usa.*

> **한국어 (검토용)**
> **가지고 다닐 것들** (구분 쪽)
> 이다음은 한 번 읽고 끝나는 쪽이 아니에요. 쓰는 쪽이에요.

---

## El método en una página

**Cada día:**
1. Lee la frase.
2. Lee la regla.
3. Haz el paso de cinco minutos.
4. Marca la casilla.
5. Escribe una línea en "Lo que noté".

**Las cuatro semanas:**
- **Semana 1 · Soltar.** Mirar lo que cargas y dejar lo que no es tuyo.
- **Semana 2 · Cuidarte.** Tratarte como a alguien que vale la pena cuidar.
- **Semana 3 · Atreverte.** Pequeñas valentías: una opinión, un pedido, algo nuevo, una pregunta.
- **Semana 4 · Quedarte contigo.** Estar contigo sin escapar, y descubrir que eres buena compañía.

**La única regla si fallas:** no empiezas de nuevo, no repones días. Solo haces la página de hoy.

*Every day: read the phrase, read the rule, do the five-minute step, tick the box, write one line. If you miss a day, don't restart and don't catch up. Just do today's page.*

> **한국어 (검토용)**
> **한 쪽으로 보는 방법**
> 매일: ① 문구를 읽는다 ② 규칙을 읽는다 ③ 5분짜리 한 걸음을 한다 ④ 체크한다 ⑤ "오늘 느낀 것"에 한 줄 쓴다.
> 4주: 1주 내려놓기(짊어진 것을 보고 내 것이 아닌 걸 내려놓기) · 2주 나를 돌보기(돌볼 가치가 있는 사람처럼 나를 대하기) · 3주 용기 내기(작은 용기: 의견 하나, 부탁 하나, 새로운 것, 질문 하나) · 4주 나와 함께 있기(도망치지 않고 나와 있으며, 내가 좋은 동행임을 알아 가기).
> 빠뜨렸을 때 단 하나의 규칙: 다시 시작하지 않고, 밀린 날을 채우지 않는다. 오늘 쪽만 한다.

---

## Hoja de 30 casillas para el refri

*Recórtala y pégala donde la veas todos los días.*

*(PDF에서는 ▢ 대신 작은 테두리 칸으로 그림)*

| Semana | | | | | | | | |
|---|---|---|---|---|---|---|---|---|
| 1 · Soltar | 1 ▢ | 2 ▢ | 3 ▢ | 4 ▢ | 5 ▢ | 6 ▢ | 7 ▢ | |
| 2 · Cuidarte | 8 ▢ | 9 ▢ | 10 ▢ | 11 ▢ | 12 ▢ | 13 ▢ | 14 ▢ | 15 ▢ |
| 3 · Atreverte | 16 ▢ | 17 ▢ | 18 ▢ | 19 ▢ | 20 ▢ | 21 ▢ | 22 ▢ | |
| 4 · Quedarte contigo | 23 ▢ | 24 ▢ | 25 ▢ | 26 ▢ | 27 ▢ | 28 ▢ | 29 ▢ | 30 ▢ |

**Esta hoja es un registro, no un juicio.**

*A record, not a courtroom. Cut it out and stick it where you'll see it every day.*

> **한국어 (검토용)**
> **냉장고용 30칸 체크 시트**
> 오려서 매일 보이는 곳에 붙여요. (표: 1주 1~7, 2주 8~15, 3주 16~22, 4주 23~30)
> 이 시트는 기록이지, 재판이 아니에요.

---

## Bonus 1 · Inicio rápido: 7 días

*¿No tienes cabeza para treinta días? Empieza con siete. Siete pasos sacados del diario, uno al día.*

| Día | Paso | De la semana |
|---|---|---|
| 1 | Escribe tres cosas que cargas y tacha una que no es tuya. | Soltar |
| 2 | Toma tu primer vaso de agua despacio, antes de ver el celular. | Cuidarte |
| 3 | Di en voz alta una opinión que normalmente te guardarías. | Atreverte |
| 4 | Pide algo pequeño exactamente como lo quieres. | Atreverte |
| 5 | Ten una cita de cinco minutos contigo, sin celular. | Quedarte contigo |
| 6 | Antes de dormir, di en voz alta una cosa que hiciste bien hoy. | Quedarte contigo |
| 7 | Escribe cinco veces en que fuiste valiente. | Cierre |

*Seven days, one step each. When you finish, if you want more, open the full journal on Day 1.*

> **한국어 (검토용)**
> **보너스 1 · 빠른 시작: 7일**
> 30일은 엄두가 안 나요? 7일로 시작해요. 다이어리에서 고른 일곱 걸음, 하루에 하나씩.
> 1일 짊어진 것 세 가지를 적고 내 것이 아닌 것 하나 지우기(내려놓기) · 2일 휴대폰 보기 전에 첫 물 한 잔 천천히 마시기(나를 돌보기) · 3일 평소 삼키던 의견 하나 소리 내 말하기(용기) · 4일 작은 것 하나를 원하는 그대로 정확히 부탁하기(용기) · 5일 휴대폰 없이 나와 5분 약속(나와 함께) · 6일 자기 전에 오늘 잘한 일 하나 소리 내 말하기(나와 함께) · 7일 용감했던 다섯 번 적기(마무리)
> 7일, 하루 한 걸음. 끝나고 더 하고 싶으면 본편 1일차를 펼쳐요.

---

## Bonus 2 · 12 frases para imprimir

*Recórtalas, pégalas, regálalas. Doce tarjetas para los días que necesiten una.*

1. No tienes que cargar hoy lo que ya pesaba ayer. · *You don't have to carry today what was already heavy yesterday.*
2. Decir no también es una forma de decirte sí. · *Saying no is also a way of saying yes to yourself.*
3. Si no se lo dirías a quien quieres, no te lo digas a ti. · *If you wouldn't say it to someone you love, don't say it to yourself.*
4. Pedir ayuda no te quita fuerza, te quita peso. · *Asking for help doesn't take away your strength, it takes away weight.*
5. Tu voz no estorba. También es parte de la conversación. · *Your voice isn't in the way. It's part of the conversation.*
6. Lo que quieres también merece decirse en voz alta. · *What you want deserves to be said out loud too.*
7. Lo nuevo da miedo solo hasta la segunda vez. · *New things are scary only until the second time.*
8. Hazlo mal, pero hazlo tuyo. · *Do it badly, but make it yours.*
9. Estar contigo también es buena compañía. · *Being with yourself is good company too.*
10. Lo que hiciste bien hoy también cuenta, aunque nadie lo haya visto. · *What you did well today counts, even if no one saw it.*
11. Cumplirte poco vale más que prometerte mucho. · *Keeping small promises to yourself beats making big ones.*
12. No volviste atrás. Volviste a ti. · *You didn't go back. You came back to yourself.*

> **한국어 (검토용)**
> **보너스 2 · 인쇄용 문구 12장**
> 오려서 붙이고, 선물해요. 필요한 날을 위한 카드 열두 장.
> 1. 어제 이미 무거웠던 걸 오늘까지 들고 갈 필요는 없어.
> 2. "아니"라고 말하는 것도 나에게 "응"이라고 말하는 방법이야.
> 3. 사랑하는 사람에게 하지 않을 말이라면, 나에게도 하지 마.
> 4. 도움을 청한다고 힘이 빠지지 않아. 짐이 덜어질 뿐이야.
> 5. 네 목소리는 방해가 아니야. 그것도 대화의 일부야.
> 6. 네가 원하는 것도 소리 내어 말할 가치가 있어.
> 7. 새로운 건 두 번째까지만 무서워.
> 8. 서툴러도 좋아. 대신 너답게 해.
> 9. 나와 함께 있는 것도 좋은 동행이야.
> 10. 오늘 네가 잘한 일도, 아무도 못 봤어도 계산에 들어가.
> 11. 크게 약속하는 것보다 작게 지키는 게 더 값져.
> 12. 넌 과거로 돌아간 게 아니야. 너에게 돌아온 거야.

---

## Bonus 3 · Carta para ti, dentro de un año

*Escríbela hoy. Ponle fecha. Guárdala en un sobre y ábrela dentro de un año.*

**Fecha de hoy:** ____ / ____ / ________ **Abrir el:** ____ / ____ / ________

**Hola, yo de dentro de un año:**

Hoy estoy ____________________________________________________.
Lo que más me importa ahora es ________________________________.
Algo que solté en estos 30 días: _______________________________.
Algo que me atreví a hacer: ___________________________________.
Lo que espero que sigas haciendo: ______________________________.
Lo que quiero decirte si las cosas están difíciles: _______________
_____________________________________________________________.

Con cariño, ______________________

*Write a letter to yourself one year from now. Date it, seal it, and open it next year.*

> **한국어 (검토용)**
> **보너스 3 · 1년 뒤의 나에게 쓰는 편지**
> 오늘 써요. 날짜를 적어요. 봉투에 넣어 두고 1년 뒤에 열어요.
> 오늘 날짜: ____ / 여는 날: ____
> 1년 뒤의 나에게:
> 오늘 나는 ____. / 지금 가장 소중한 건 ____. / 이 30일 동안 내려놓은 것: ____. / 용기 내서 한 일: ____. / 네가 계속했으면 하는 것: ____. / 힘든 때라면 해 주고 싶은 말: ____.
> 사랑을 담아, ____

---

## La letra pequeña

CARTAVIVA no es una persona. Es una marca y un proyecto de frases propias, *Frases que suenan*. Este diario se hizo con ayuda de herramientas de inteligencia artificial y fue revisado a mano.

Este diario no es terapia, ni consejo médico, ni tratamiento de nada. Es una colección de pasos pequeños para acompañar tus días. Si estás pasando por algo que pesa más de lo que una página puede sostener, hablar con alguien es lo más valiente que puedes hacer.

**Ayuda gratuita:**
- **México:** Línea de la Vida, 800 911 2000 (gratis, todos los días, las 24 horas).
- **Otros países:** llama al número de emergencias de tu país o busca la línea de apoyo emocional de tu localidad.
- **Si estás en peligro ahora mismo:** llama al número de emergencias local.

Todas las frases de este libro son originales de CARTAVIVA.

*Frases que suenan.*

*CARTAVIVA is a brand, not a person. This journal was made with the help of AI tools and reviewed by hand. It is not therapy, medical advice or treatment. If something weighs more than a page can hold, talking to someone is the bravest move. Free help in Mexico: Línea de la Vida, 800 911 2000. Elsewhere: your local emergency or support line.*

> **한국어 (검토용)**
> **작은 글씨**
> CARTAVIVA는 사람이 아니에요. 자체 문구 브랜드이자 프로젝트, *Frases que suenan*이에요. 이 다이어리는 AI 도구의 도움을 받아 만들고 사람이 직접 검토했어요.
> 이 다이어리는 상담도, 의학적 조언도, 어떤 치료도 아니에요. 하루하루를 함께하는 작은 걸음 모음이에요. 한 쪽이 감당할 수 있는 것보다 무거운 일을 겪고 있다면, 누군가와 이야기하는 게 할 수 있는 가장 용감한 일이에요.
> 무료 도움: 멕시코 Línea de la Vida 800 911 2000(무료, 매일 24시간) · 다른 나라: 그 나라 긴급번호나 지역 정서 지원 상담 전화 · 지금 위험하다면: 지역 긴급번호.
> 이 책의 모든 문구는 CARTAVIVA 자체 작성이에요.
> *Frases que suenan.*
