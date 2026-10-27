# La tienda de las frases perdidas — 설계 + 견본 (승인 대기)

> 상태: 설계·견본 1장 검토 중. 승인 전에는 나머지 11장을 쓰지 않는다.
> 인물·사건 모두 창작. 장 끝 문구는 자체 작성, `check-phrases.mjs` 통과(실패 0·경고 0).

## 1. 설계

| 항목 | 내용 |
|---|---|
| 제목 | **La tienda de las frases perdidas** |
| 부제 | Doce historias de CARTAVIVA / Twelve stories by CARTAVIVA |
| 표지 문구 | En un callejón de la Ciudad de México hay una tienda que vende las palabras que nunca dijiste. |
| 표지 시리즈 줄 | *Frases que suenan* · @cartaviva_frases |
| 형식 | 짧은 연작 소설 12장 + 장마다 문구 카드 1쪽 |
| 언어 | 본문 스페인어. 장 끝 카드는 스페인어 + 영어. 영어판 전체는 승인 후 따로 |
| 톤 | 따뜻하고 살짝 웃김. 유머는 이야기 속에서만, 카드 문구는 감성 톤 |
| 독자 | 감성 문구를 저장·공유하는 스페인어권 독자, 선물용 |
| 가격 | $7 |
| 분량(예상) | 장당 1,200~1,800단어, 약 70쪽 |

### 세계관과 인물
- **가게**: 코요아칸의 좁은 골목, 간판 없이 문에 "Se buscan frases perdidas"(잃어버린 문장 찾아 드림)만 적힌 가게. 벽 가득 서랍, 서랍마다 봉투(sobre)
- **가게 규칙**: *Aquí las frases no se regalan: se pagan con algo verdadero.* (여기서 문장은 공짜가 아니다. 진짜인 무언가로 값을 치른다.) 손님은 돈 대신 진실 하나를 고백한다
- **Doña Remedios** (72): 주인. 손끝에 늘 잉크가 묻어 있고, 손님 얼굴만 보고 어느 서랍을 열지 안다
- **Bruno** (14): 손자. 방학 동안 억지로 가게를 돕는다. 의심 많고 말이 빨라 웃음 담당. 손님 기록 공책을 쓴다
- **Coma** (고양이): 쉼표라는 이름. 꼭 중요한 순간에 계산대 위에 눕는다

### 12장 목차
1. El señor que quemó los tamales — 30년 동안 형과 말을 안 한 할아버지
2. La chica que ensayaba "te quiero" — 첫 고백을 연습하는 고등학생
3. El hombre que llegó tarde a despedirse — 작별 인사를 놓친 남자
4. La mamá que no sabía decir "estoy cansada" — 지쳤다는 말을 못 하는 엄마
5. El mariachi sin su última canción — 마지막 곡을 잃어버린 마리아치 (곡·가사 모두 창작)
6. Dos hermanas y un "gracias" de veinte años — 20년 늦은 고맙다는 말
7. El niño del primer día — 전학 첫날을 앞둔 아이
8. La novia que quería decir "todavía no" — 결혼을 미루고 싶은 신부
9. El repartidor que coleccionaba buenos días — 아침 인사를 모으는 배달원
10. La mujer que se escribió a sí misma — 자기 자신에게 편지를 쓴 여자
11. Bruno compra una frase — 반전: 손자가 처음으로 손님이 된다
12. La frase de Doña Remedios — 마지막 장: 주인이 잃어버린 문장

**뒷부분**: 오려 쓰는 문구 카드 12장 · "Tu sobre"(내가 잃어버린 문장 적는 빈 봉투 쪽) · 작은 글씨(창작 소설이며 인물은 허구, AI 도움으로 만든 책이라는 표시)

### 디자인
- 색: 낡은 종이 `#F1E7D6` · 잉크 녹색 `#2F4A3E` · 놋쇠 금색 `#B08D57`
- 글꼴: Playfair Display(제목·카드) + Noto Serif(본문)
- 장 시작마다 서랍 번호(Cajón 1~12) 장식, 장 끝 카드 쪽은 봉투 모양 틀
- 표지: 글자 디자인 + 서랍 그림(선 그림). 업그레이드 = 영주가 찍은 골목·문 사진 1장

---

## 2. 견본 — Capítulo 1

### Cajón 1 · El señor que quemó los tamales

La tienda no tenía letrero. Solo un papel pegado en la puerta, escrito a mano con tinta verde: *Se buscan frases perdidas*. Bruno pensaba que eso era lo más triste que había visto en su vida, y llevaba apenas tres días ahí.

—Abuela, nadie va a entrar —dijo, con los pies sobre una caja—. Está lloviendo. Y además, nadie pierde frases. La gente pierde llaves.

Doña Remedios no levantó la vista. Estaba limpiando un frasco que no necesitaba limpieza.

—La gente pierde llaves porque está pensando en las frases que perdió —contestó.

Bruno iba a responder algo inteligente cuando sonó la campanita.

En la puerta había un señor de sombrero, empapado hasta los zapatos. Tenía bigote blanco, un paraguas cerrado que claramente no había usado y la cara de alguien que había caminado alrededor de la cuadra varias veces antes de decidirse.

—Buenas tardes —dijo—. Me dijeron que aquí… bueno. Que aquí ayudan.

—Pásele, don —dijo Doña Remedios—. Bruno, quítate de esa caja y dale una silla al señor.

Bruno se quitó de la caja. Coma, la gata, se subió al mostrador y se acostó justo en medio, como si el asunto fuera con ella.

El señor se llamaba Aurelio. Tenía ochenta y un años, dos nietas en Monterrey y un hermano mayor, Ernesto, que vivía a seis cuadras.

—Seis cuadras —repitió, mirando sus manos—. Y no nos hablamos desde la Navidad del noventa y cuatro.

Bruno hizo la cuenta en voz baja y abrió mucho los ojos.

—¿Treinta años? ¿Qué pasó? ¿Alguien se murió? ¿Una herencia?

—Bruno —dijo su abuela.

—Unos tamales —dijo don Aurelio.

Hubo un silencio. Coma bostezó.

—Mi mamá dejó los tamales en la olla y nos encargó cuidarlos mientras iba por más hojas —explicó el señor—. Ernesto y yo nos pusimos a ver el partido. Cuando ella regresó, olía a quemado hasta la calle. Ernesto dijo que yo tenía que haberle bajado al fuego. Yo dije que él. Mi mamá lloró. Era su receta, la de su mamá. Esa noche no hubo tamales, y Ernesto y yo nos dijimos cosas que no se dicen.

—¿Por unos tamales? —susurró Bruno.

—Al principio fue por los tamales —dijo don Aurelio—. Luego fue por orgullo. Y luego ya fue por costumbre. Uno no se da cuenta de cuándo una pelea se vuelve una casa donde vives.

Doña Remedios asintió despacio, como si eso también lo tuviera guardado en algún cajón.

—Mi hermano está enfermo —siguió él—. Nada grave, dicen. Pero tiene ochenta y cuatro. Y yo quiero ir a su casa y decirle algo, y cada vez que llego a la puerta se me borra todo. Ensayo en el camino y en la puerta se me borra.

—Entonces vino al lugar correcto —dijo Doña Remedios—. Pero ya sabe cómo funciona esto, ¿verdad? Aquí las frases no se regalan.

Don Aurelio sacó la cartera. Bruno sintió algo de alivio; al fin un cliente que pagaba como la gente normal.

—Guárdela, don. Aquí se pagan con algo verdadero.

El señor se quedó quieto mucho rato. Afuera la lluvia hacía ruido de aplausos lejanos. Coma movió la cola una vez.

—Fui yo —dijo por fin, muy bajito—. El fuego. Ernesto me pidió que le bajara durante el medio tiempo y le dije que sí. Y no lo hice. Me acordé a los cinco minutos y ya no quise levantarme. Treinta años diciendo que fue él.

Bruno abrió la boca. Su abuela le pisó el pie sin mirarlo.

—Gracias —dijo Doña Remedios—. Eso es lo más caro que me han pagado esta semana.

Se levantó, caminó hasta la pared de cajones y pasó la mano sobre ellos como quien busca una canción en la radio. Se detuvo en uno de abajo, casi escondido detrás de una escoba. Lo abrió. Sacó un sobre color crema, con la orilla un poco doblada.

—Este lleva mucho tiempo esperando —dijo—. No lo abra aquí. Ábralo en la puerta de su hermano.

Don Aurelio tomó el sobre con las dos manos, como si pesara.

—¿Y si no me abre?

—Entonces lo deja debajo de la puerta. Las frases buenas encuentran el camino.

Cuando la campanita sonó otra vez y el señor desapareció entre la lluvia, Bruno se cruzó de brazos.

—Abuela. ¿Qué decía el sobre?

—No sé.

—¿Cómo que no sabes? Es tu tienda.

—Yo cuido los cajones, mijo. No leo el correo ajeno.

Bruno abrió su cuaderno y escribió con letra de enojo: *Cliente 1. Don Aurelio. Pagó con una mentira de 30 años. Se llevó un sobre. Nadie sabe qué decía. Esto no tiene sentido.*

---

Una semana después, a la hora de cerrar, la campanita sonó dos veces seguidas.

Entraron dos señores de bigote blanco. Uno era don Aurelio. El otro era más alto, más flaco y tenía exactamente la misma manera de fruncir la boca.

—Te digo que le echaste demasiada sal —decía el alto.

—Y yo te digo que la receta lleva esa sal —decía don Aurelio.

—La receta de mi mamá no llevaba tanta.

—Nuestra mamá.

—Eso.

Bruno miró a su abuela. Su abuela estaba sonriendo de una forma que él no le conocía.

Don Aurelio dejó sobre el mostrador un paquete envuelto en una servilleta de tela, todavía caliente.

—No venimos a comprar nada —dijo—. Venimos a pagar la cuenta completa. Son de rajas. Esta vez nadie vio el partido.

—Esta vez él no tenía tele —dijo Ernesto.

Se fueron peleando hasta la esquina. Bruno los vio por la ventana: uno le acomodaba al otro la bufanda, el otro lo dejaba.

Coma ya se había subido al mostrador y olfateaba la servilleta con mucho interés.

—Abuela —dijo Bruno, despacio—. ¿Tú sabías que iba a funcionar?

Doña Remedios desenvolvió los tamales y le pasó uno.

—Yo no sé nada, mijo. Pero los tamales quemados también se pueden volver a hacer.

Bruno abrió su cuaderno, tachó *Esto no tiene sentido* y escribió debajo: *Bueno. A lo mejor un poco.*

---

#### El sobre del cajón 1

> ### Perdóname tarde, pero perdóname entero.
> *Forgive me late, but forgive me whole.*

---

## 3. 견본 한국어 번역 (검토용, 책에는 넣지 않음)

### 서랍 1 · 타말레를 태운 할아버지

가게에는 간판이 없었다. 문에 초록 잉크로 손수 쓴 종이 한 장만 붙어 있었다. *잃어버린 문장 찾아 드림.* 브루노는 그게 살면서 본 것 중 제일 슬픈 문구라고 생각했다. 가게에 나온 지 겨우 사흘째였다.

"할머니, 아무도 안 들어와요." 브루노가 상자에 발을 올린 채 말했다. "비 오잖아요. 그리고 문장을 잃어버리는 사람은 없어요. 사람들은 열쇠를 잃어버리죠."
레메디오스 할머니는 고개도 들지 않았다. 닦을 필요도 없는 병을 닦고 있었다.
"사람들이 열쇠를 잃어버리는 건, 잃어버린 문장을 생각하느라 그런 거야."

브루노가 똑똑한 대꾸를 하려던 순간 종이 울렸다. 문간에 모자 쓴 할아버지가 서 있었다. 신발까지 흠뻑 젖었고, 하얀 콧수염에, 접힌 채로 한 번도 안 편 게 분명한 우산을 들고, 몇 바퀴나 동네를 돈 끝에 겨우 들어온 얼굴이었다.

할아버지 이름은 아우렐리오. 여든한 살, 몬테레이에 손녀 둘, 그리고 여섯 블록 떨어진 곳에 사는 형 에르네스토가 있었다.
"여섯 블록." 그가 손을 내려다보며 말했다. "그런데 94년 크리스마스 이후로 말을 안 해요."
"30년이요? 누가 죽었어요? 유산 싸움?" 브루노가 물었다.
"브루노." 할머니가 말했다.
"타말레요." 할아버지가 말했다.

어머니가 옥수수 잎을 더 사러 나가며 형제에게 냄비를 맡겼는데, 둘이 축구 중계를 보다가 타말레를 태웠다. 서로 네가 불을 줄였어야 했다고 싸웠고, 어머니는 울었고, 그날 밤 둘은 해서는 안 될 말을 주고받았다.
"처음엔 타말레 때문이었죠. 그다음엔 자존심 때문이었고, 그다음엔 그냥 습관이 됐어요. 싸움이 언제 사는 집이 돼 버리는지 사람은 모르더라고요."

형이 아프다고 했다. 크게 아픈 건 아니래도 여든넷이다. 찾아가서 무슨 말이든 하고 싶은데, 문 앞에만 서면 연습한 말이 다 지워진다.
"여기선 문장을 공짜로 주지 않아요." 할머니가 말했다. 할아버지가 지갑을 꺼내자 할머니가 말렸다. "넣어 두세요. 여기선 진짜인 걸로 값을 치러요."

한참 뒤 할아버지가 아주 작게 말했다.
"나였어요. 불. 형이 하프타임에 불 좀 줄이라고 했고, 나는 알았다고 했어요. 그런데 안 했어요. 5분 뒤에 생각났는데 일어나기 싫었어요. 30년 동안 형 탓이라고 했어요."
"고맙습니다. 이번 주에 받은 값 중 제일 비싸네요."

할머니는 서랍 벽을 라디오 주파수 찾듯 쓰다듬다가, 빗자루 뒤에 숨은 아래 칸 서랍에서 모서리가 접힌 크림색 봉투를 꺼냈다.
"이건 오래 기다렸어요. 여기서 열지 말고, 형님 집 문 앞에서 여세요."
"형이 문을 안 열어 주면요?"
"그럼 문 밑으로 밀어 넣으세요. 좋은 문장은 길을 찾아가요."

할아버지가 떠나자 브루노가 물었다. "봉투에 뭐라고 쓰여 있었어요?" "몰라." "할머니 가게잖아요!" "나는 서랍을 지킬 뿐이야. 남의 편지는 안 읽어."
브루노는 공책에 화난 글씨로 적었다. *손님 1. 아우렐리오 할아버지. 30년 된 거짓말로 계산함. 봉투 하나 가져감. 내용은 아무도 모름. 말도 안 됨.*

일주일 뒤 문 닫을 시간, 종이 두 번 연달아 울렸다. 하얀 콧수염 두 사람. 하나는 아우렐리오, 하나는 더 크고 마르고 입을 삐죽이는 모양이 똑같은 사람.
"소금을 너무 넣었다니까." "레시피에 그만큼 들어가." "우리 엄마 레시피엔 그렇게 안 들어갔어." "우리 엄마." "그래, 그거."
할아버지가 아직 따뜻한 천 냅킨 꾸러미를 계산대에 올려놓았다.
"뭘 사러 온 게 아니에요. 외상을 다 갚으러 왔어요. 고추 타말레예요. 이번엔 아무도 축구 안 봤어요."
"이번엔 얘네 집에 TV가 없었거든." 에르네스토가 말했다.

둘은 모퉁이까지 티격태격하며 걸어갔다. 하나가 다른 하나의 목도리를 고쳐 매 주고, 다른 하나는 가만히 있었다.
"할머니, 될 줄 알았어요?"
할머니가 타말레 하나를 건넸다. "난 아무것도 몰라. 그래도 탄 타말레도 다시 만들 수는 있지."
브루노는 공책의 *말도 안 됨*에 줄을 긋고 그 아래 적었다. *뭐. 조금은 말이 될지도.*

#### 서랍 1의 봉투
> **늦게라도 용서해 줘. 대신 온전히 용서해 줘.**
