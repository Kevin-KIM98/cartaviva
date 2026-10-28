# La tienda de las frases perdidas — 설계 + 견본 (승인 대기)

> 상태: 원고 완성 + 독자 검토 반영(2026-10-28). PDF는 docs/ebooks/pdf/, 빌더 tools/ebook/build_ebook.py (SPEC 5.22).
> `한국어 번역 (검토용)` 부분은 책에 넣지 않는다(영주 해석용).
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
| 분량 | 장당 약 900~1,400단어, 61쪽(판매용 PDF, 6×9in) |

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

## 2. 원고

### Cajón 1 · El señor que quemó los tamales

La tienda no tenía letrero. Solo un papel pegado en la puerta, escrito a mano con tinta verde: *Se buscan frases perdidas*, y abajo, más chiquito, una línea que Bruno nunca se había molestado en leer. Bruno pensaba que eso era lo más triste que había visto en su vida, y llevaba apenas tres días ahí.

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

Se fueron peleando hasta la esquina. Bruno los vio por la ventana: uno le acomodaba al otro el cuello de la camisa, el otro lo dejaba.

Coma ya se había subido al mostrador y olfateaba la servilleta con mucho interés.

—Abuela —dijo Bruno, despacio—. ¿Tú sabías que iba a funcionar?

Doña Remedios desenvolvió los tamales y le pasó uno.

—Yo no sé nada, mijo. Pero los tamales quemados también se pueden volver a hacer.

Bruno abrió su cuaderno, tachó *Esto no tiene sentido* y escribió debajo: *Bueno. A lo mejor un poco.*

---

#### El sobre del cajón 1

> ### Perdóname tarde, pero perdóname entero.
> *Forgive me late, but forgive me whole.*

#### 한국어 번역 (검토용)

**서랍 1 · 타말레를 태운 할아버지**

가게에는 간판이 없었다. 문에 초록 잉크로 손수 쓴 종이 한 장만 붙어 있었다. *잃어버린 문장 찾아 드림.* 그 아래에는 더 작은 글씨로 한 줄이 더 있었는데, 브루노는 한 번도 읽어 볼 생각을 하지 않았다. 브루노는 그게 살면서 본 것 중 제일 슬픈 것이라고 생각했다. 가게에 나온 지 겨우 사흘째였는데도.

"할머니, 아무도 안 들어올 거예요." 브루노가 상자 위에 발을 올린 채 말했다. "비 오잖아요. 그리고 문장을 잃어버리는 사람은 없어요. 사람들은 열쇠를 잃어버리죠."

레메디오스 할머니는 고개도 들지 않았다. 닦을 필요도 없는 병을 닦고 있었다.

"사람들이 열쇠를 잃어버리는 건 잃어버린 문장을 생각하고 있어서야." 할머니가 대답했다.

브루노가 뭔가 똑똑한 대꾸를 하려던 참에 문에 달린 작은 종이 울렸다.

문간에 모자를 쓴 할아버지가 서 있었다. 신발까지 흠뻑 젖어 있었다. 하얀 콧수염에, 한 번도 펴지 않은 게 분명한 접힌 우산을 들고, 들어오기로 마음먹기 전에 동네를 몇 바퀴나 돈 사람의 얼굴을 하고 있었다.

"안녕하세요." 할아버지가 말했다. "여기서… 그러니까. 여기서 도와준다고 들었어요."

"들어오세요, 어르신." 레메디오스 할머니가 말했다. "브루노, 그 상자에서 내려오고 어르신께 의자 드려."

브루노는 상자에서 내려왔다. 고양이 코마가 계산대 위로 올라가 한가운데에 딱 누웠다. 마치 이 일이 자기 일이라는 듯이.

할아버지의 이름은 아우렐리오였다. 여든한 살이고, 몬테레이에 손녀가 둘 있고, 여섯 블록 떨어진 곳에 사는 형 에르네스토가 있었다.

"여섯 블록." 할아버지가 자기 손을 내려다보며 되뇌었다. "그런데 94년 크리스마스 이후로 서로 말을 안 해요."

브루노는 작은 소리로 셈을 해 보더니 눈이 휘둥그레졌다.

"30년이요? 무슨 일이 있었는데요? 누가 죽었어요? 유산 문제예요?"

"브루노." 할머니가 말했다.

"타말레요." 아우렐리오 할아버지가 말했다.

침묵이 흘렀다. 코마가 하품을 했다.

"어머니가 타말레를 냄비에 올려놓고, 옥수수 잎을 더 사 오는 동안 우리한테 지켜보라고 맡기셨어요." 할아버지가 설명했다. "에르네스토하고 나는 축구 중계를 보기 시작했죠. 어머니가 돌아왔을 때는 길가에서부터 탄내가 났어요. 에르네스토는 내가 불을 줄였어야 했다고 했어요. 나는 형이 그랬어야 했다고 했고요. 어머니는 우셨어요. 어머니의 레시피, 외할머니의 레시피였거든요. 그날 밤엔 타말레가 없었고, 에르네스토와 나는 해서는 안 되는 말들을 주고받았어요."

"타말레 때문에요?" 브루노가 속삭였다.

"처음엔 타말레 때문이었지." 아우렐리오 할아버지가 말했다. "그다음엔 자존심 때문이었고. 그다음엔 그냥 습관이 됐어. 싸움이 언제부터 내가 사는 집이 돼 버리는지, 사람은 알아차리지 못하더라."

레메디오스 할머니가 천천히 고개를 끄덕였다. 마치 그 말도 어느 서랍엔가 넣어 두었다는 듯이.

"형이 아파요." 할아버지가 말을 이었다. "심각한 건 아니래요. 그래도 여든넷이에요. 형네 집에 가서 뭐라도 말하고 싶은데, 문 앞에만 가면 전부 지워져요. 오는 길에 연습을 하는데, 문 앞에서 지워져 버려요."

"그럼 제대로 찾아오셨네요." 레메디오스 할머니가 말했다. "그런데 여기가 어떻게 돌아가는지는 아시죠? 여기서는 문장을 공짜로 주지 않아요."

아우렐리오 할아버지가 지갑을 꺼냈다. 브루노는 조금 안심이 됐다. 드디어 보통 사람들처럼 돈을 내는 손님이었다.

"넣어 두세요, 어르신. 여기서는 진짜인 무언가로 값을 치러요."

할아버지는 한참 동안 가만히 있었다. 밖에서는 빗소리가 멀리서 들려오는 박수 소리 같았다. 코마가 꼬리를 한 번 흔들었다.

"나였어요." 마침내 할아버지가 아주 낮게 말했다. "불. 에르네스토가 하프타임에 불 좀 줄이라고 했고, 나는 알았다고 했어요. 그런데 안 했어요. 5분 뒤에 생각났는데 일어나기가 싫었어요. 30년 동안 형 탓이라고 말하고 다녔어요."

브루노가 입을 벌렸다. 할머니가 쳐다보지도 않고 브루노의 발을 밟았다.

"고맙습니다." 레메디오스 할머니가 말했다. "이번 주에 받은 값 중에 제일 비싸네요."

할머니는 일어나서 서랍 벽 앞으로 걸어가, 라디오에서 노래를 찾는 사람처럼 서랍들 위로 손을 쓸었다. 그러다 아래쪽의, 빗자루 뒤에 거의 숨어 있는 서랍 하나에서 멈췄다. 서랍을 열었다. 모서리가 살짝 접힌 크림색 봉투 하나를 꺼냈다.

"이건 아주 오래 기다렸어요." 할머니가 말했다. "여기서 열지 마세요. 형님 댁 문 앞에서 여세요."

아우렐리오 할아버지는 무겁기라도 한 듯 두 손으로 봉투를 받았다.

"형이 문을 안 열어 주면요?"

"그럼 문 밑으로 밀어 넣으세요. 좋은 문장은 길을 찾아가요."

종이 다시 울리고 할아버지가 빗속으로 사라지자, 브루노가 팔짱을 꼈다.

"할머니. 봉투에 뭐라고 쓰여 있었어요?"

"몰라."

"모른다니요? 할머니 가게잖아요."

"나는 서랍을 지킬 뿐이란다, 얘야. 남의 편지는 안 읽어."

브루노는 공책을 펴고 화난 글씨로 적었다. *손님 1. 아우렐리오 할아버지. 30년 된 거짓말로 계산함. 봉투 하나 가져감. 뭐라고 쓰여 있었는지 아무도 모름. 이건 말이 안 됨.*

---

일주일 뒤, 문 닫을 시간에 종이 연달아 두 번 울렸다.

하얀 콧수염의 할아버지 둘이 들어왔다. 한 사람은 아우렐리오 할아버지였다. 다른 사람은 키가 더 크고 더 말랐는데, 입을 삐죽이는 모양이 똑같았다.

"소금을 너무 넣었다니까." 키 큰 쪽이 말하고 있었다.

"레시피에 그만큼 들어간다니까." 아우렐리오 할아버지가 말하고 있었다.

"우리 엄마 레시피엔 그렇게 많이 안 들어갔어."

"우리 엄마."

"그래, 그거."

브루노가 할머니를 쳐다봤다. 할머니는 브루노가 한 번도 본 적 없는 얼굴로 웃고 있었다.

아우렐리오 할아버지가 아직 따뜻한 천 냅킨 꾸러미를 계산대 위에 올려놓았다.

"뭘 사러 온 게 아니에요." 할아버지가 말했다. "밀린 값을 다 치르러 왔어요. 고추 타말레예요. 이번엔 아무도 축구 안 봤어요."

"이번엔 얘네 집에 텔레비전이 없었거든." 에르네스토 할아버지가 말했다.

두 사람은 모퉁이까지 티격태격하며 걸어갔다. 브루노는 창문으로 그들을 지켜봤다. 한 사람이 다른 사람의 셔츠 깃을 바로잡아 주었고, 다른 사람은 가만히 맡겨 두었다.

코마는 벌써 계산대 위에 올라가 냅킨 냄새를 아주 열심히 맡고 있었다.

"할머니." 브루노가 천천히 말했다. "될 줄 알았어요?"

레메디오스 할머니가 타말레 꾸러미를 풀어 하나를 건넸다.

"나는 아무것도 몰라, 얘야. 그래도 탄 타말레도 다시 만들 수는 있지."

브루노는 공책을 펴서 *이건 말이 안 됨*에 줄을 긋고, 그 아래에 적었다. *뭐. 어쩌면 조금은.*

#### 서랍 1의 봉투

> **늦게라도 용서해 줘. 대신 온전히 용서해 줘.**

---

### Cajón 2 · La chica que ensayaba "te quiero"

El martes no llovió, y Bruno lo tomó como una ofensa personal. Sin lluvia no tenía excusa para quedarse adentro, y su abuela ya le había dado tres tareas: barrer la banqueta, darle de comer a Coma y encontrar el sacapuntas, que nadie había visto desde 1998.

Estaba buscando el sacapuntas debajo del mostrador cuando sonó su celular. En la pantalla decía *Ma*.

—Sí, ma —contestó, sin salir de debajo del mostrador—. Bien. Sí. Sí comí. No, no he hablado con él. Luego te marco, estoy trabajando.

Colgó. Desde arriba, Doña Remedios lo miraba con la cabeza ladeada, igual que Coma cuando oye abrir una lata.

—¿Trabajando? —dijo su abuela.

—Buscando el sacapuntas. Es un trabajo.

Ella no dijo nada más, y eso fue peor.

Bruno volvió a meterse debajo del mostrador. Encontró tres ligas, un botón de abrigo, una moneda de diez centavos de las que ya no existen y una foto vieja de un señor con sombrero de palma que se reía con toda la cara. El sacapuntas no apareció. Guardó la foto en el cajón de la caja sin preguntar quién era, porque tenía la sensación de que preguntar algo hoy iba a abrir otras preguntas.

La campanita sonó a las cuatro y diez. Entró una muchacha con uniforme de prepa, la falda gris, el suéter amarrado a la cintura y una mochila que parecía pesar más que ella. Tenía el pelo recogido con un lápiz. Miró los cajones, miró a la abuela, miró a Bruno y se puso roja de golpe, como si los tres la hubieran descubierto en algo.

—Perdón —dijo—. Creo que me equivoqué de tienda.

—Nadie se equivoca de esta tienda —dijo Doña Remedios—. Siéntate, mija. ¿Cómo te llamas?

—Valeria.

Bruno salió de debajo del mostrador con polvo en el pelo. Valeria lo vio y se puso todavía más roja. Bruno, por solidaridad, también se puso rojo, y no supo por qué.

Valeria no quería sentarse. Quería, según explicó muy rápido y sin respirar, una frase. Una sola. Tres palabras, en realidad, que ya conocía, que todo el mundo conocía, que salían en todas las canciones y en todas las películas, y que ella no podía decir.

El celular de Bruno vibró sobre el mostrador. En la pantalla decía *Ma*. Él lo volteó boca abajo sin contestar. Valeria lo vio hacerlo y no dijo nada.

—"Te quiero" —dijo Bruno, porque alguien tenía que decirlo.

Valeria lo miró como si la hubiera empujado.

—¡Shhh!

—No está aquí. Sea quien sea.

—Se llama Diego —dijo ella, y se tapó la cara con las dos manos—. Se sienta atrás de mí en Química. Me presta su calculadora aunque yo tengo calculadora. Ya sé que eso no significa nada.

—A mí me parece que significa bastante —dijo Doña Remedios.

Valeria se sentó por fin. Sacó su celular y se lo enseñó a la abuela, como quien muestra una herida.

—Mire. Este es el mensaje. Lo he escrito cuarenta y tres veces. Lo conté. Lo escribo, lo leo, lo borro. Lo escribo con un punto al final y parece que estoy enojada. Lo escribo con un corazón y parece que tengo doce años. Lo escribo sin nada y parece que me da igual.

—¿Y en persona? —preguntó Bruno.

—En persona ensayo. En el espejo del baño de la escuela. Me sale perfecto. Luego él dice "hola" y yo digo "¿tienes la tarea?". Tengo la tarea. Siempre tengo la tarea.

Bruno quiso reírse, pero algo en la manera en que ella apretaba el celular se lo impidió. Coma, que había estado dormida en una repisa, bajó con mucha calma, cruzó la tienda y se subió al mostrador justo frente a Valeria. Se sentó y la miró.

—Ya te escogió —dijo la abuela—. Eso es buena señal.

—Ya sabe que aquí no aceptamos dinero, ¿verdad? —añadió—. Las frases se pagan con algo verdadero.

Valeria tardó en contestar. Se quitó el lápiz del pelo y le dio vueltas entre los dedos.

—No tengo miedo de que me diga que no —dijo al fin—. Eso es lo que todos creen. Mis amigas dicen "¿y si te dice que no?". Pero no es eso. Tengo miedo de que me diga que sí. Porque si dice que sí, ya es de verdad. Y si es de verdad, se puede romper. Mis papás se dijeron "te quiero" mil veces y ahora no se hablan.

Bruno dejó de buscar el sacapuntas. Se quedó muy quieto, mirando un punto en el suelo que no tenía nada de especial.

—Gracias —dijo Doña Remedios, con voz baja—. Eso vale mucho.

Se levantó y miró hacia arriba, a la fila más alta de cajones, la que tocaba el techo.

—Bruno. La escalera.

—¿Por qué siempre están en los cajones más difíciles?

—Porque las cosas importantes nunca están a la altura de la mano.

Bruno subió. La escalera crujía como si tuviera opiniones. Su abuela le fue diciendo: "a la izquierda, no, la otra izquierda, ese, el de la manija de vidrio". Bruno abrió el cajón. Adentro había un solo sobre, pequeño, azul pálido, con una esquina manchada de algo que parecía chocolate.

Se lo pasó a Valeria. Ella lo tomó como si fuera a quemarse.

—No lo leas aquí —dijo la abuela—. Y no lo mandes por mensaje. Esa frase se dice en voz alta o no se dice.

—¿Y si me tiembla la voz?

—Entonces va a saber que es verdad.

Valeria guardó el sobre en la bolsa de enfrente de la mochila, la del cierre, y se fue casi corriendo. En la puerta se dio la vuelta.

—¿Tú cómo te llamas?

—Bruno.

—Gracias, Bruno. Por decirlo primero.

Y se fue. Bruno se quedó viendo la puerta.

—No dije nada —murmuró.

—Dijiste "te quiero" en voz alta delante de una desconocida —dijo su abuela—. Para tu edad es casi heroico.

---

A la mañana siguiente, cuando Bruno abrió la cortina de metal, había un papel doblado en el suelo, metido por debajo de la puerta. Era una hoja de cuaderno de cuadrícula, con letra redonda y apurada.

*Bruno y señora de la tienda:*
*Se lo dije en la salida, junto a los puestos de esquites. Me tembló la voz horrible. Él se quedó callado como mil años (cuatro segundos). Luego dijo que él también, pero que no sabía cómo decirlo, y que por eso me prestaba la calculadora. ¡LA CALCULADORA!*
*Nunca abrí el sobre. No hizo falta. ¿Eso está bien? Se lo regreso.*
*Valeria*
*P.D. Bruno: si alguien te llama "ma" en el celular, dile algo bonito. Aunque sea corto.*

Doblado dentro de la hoja estaba el sobre azul, cerrado.

Doña Remedios lo tomó, lo miró un momento y, sin abrirlo, lo devolvió al cajón de la manija de vidrio. Esta vez subió ella la escalera, despacio, y no dejó que Bruno la ayudara.

Bruno arrugó la hoja. Luego la alisó contra el mostrador, con cuidado, y la guardó entre las páginas de su cuaderno. Abrió el cuaderno en la página siguiente.

*Cliente 2. Valeria. Pagó con: le da miedo que le digan que sí. Se llevó un sobre azul. NO LO ABRIÓ. Lo devolvió. Funcionó igual. Esto tiene cada vez menos sentido.*

Abajo, en una esquina, con letra más chiquita, escribió *llamar a ma*, y luego lo tapó con el pulgar, aunque no había nadie viendo.

#### El sobre del cajón 2

> ### Te quiero, aunque me tiemble la voz al decirlo.
> *I love you, even if my voice shakes when I say it.*

#### 한국어 번역 (검토용)

### 서랍 2 · "사랑해"를 연습하던 여자아이

화요일엔 비가 오지 않았고, 브루노는 그걸 개인적인 모욕으로 받아들였다. 비가 안 오면 안에 있을 핑계가 없었는데, 할머니는 벌써 일을 세 개나 맡겨 놓았다. 가게 앞 인도 쓸기, 코마 밥 주기, 그리고 1998년 이후로 아무도 본 적 없는 연필깎이 찾기.

계산대 밑에서 연필깎이를 찾고 있는데 휴대폰이 울렸다. 화면에 *엄마*라고 떠 있었다.

"응, 엄마." 브루노는 계산대 밑에서 나오지도 않고 받았다. "잘 있어. 응. 밥 먹었어. 아니, 아빠랑은 얘기 안 했어. 나중에 전화할게, 나 일하는 중이야."

브루노는 전화를 끊었다. 위에서 레메디오스 할머니가 고개를 갸웃한 채 브루노를 내려다보고 있었다. 깡통 따는 소리를 들은 코마와 똑같은 모습이었다.

"일하는 중?" 할머니가 말했다.

"연필깎이 찾는 중이요. 그것도 일이에요."

할머니는 더는 아무 말도 하지 않았고, 그게 더 나빴다.

브루노는 다시 계산대 밑으로 들어갔다. 고무줄 세 개, 외투 단추 하나, 이제는 없어진 10센타보 동전 하나, 그리고 야자잎 모자를 쓰고 온 얼굴로 웃고 있는 아저씨의 낡은 사진 한 장이 나왔다. 연필깎이는 나오지 않았다. 브루노는 누구냐고 묻지 않고 사진을 계산대 서랍에 넣었다. 오늘 뭔가를 물으면 다른 질문들까지 열릴 것 같은 기분이 들었다.

4시 10분에 종이 울렸다. 고등학교 교복을 입은 여자아이가 들어왔다. 회색 치마에 스웨터를 허리에 묶고, 자기보다 무거워 보이는 가방을 메고 있었다. 머리는 연필 하나로 틀어 올려 고정해 놓았다. 아이는 서랍들을 보고, 할머니를 보고, 브루노를 보더니 갑자기 얼굴이 새빨개졌다. 세 사람에게 무슨 짓을 하다 들킨 것처럼.

"죄송해요." 아이가 말했다. "가게를 잘못 찾아온 것 같아요."

"이 가게를 잘못 찾아오는 사람은 없어." 레메디오스 할머니가 말했다. "앉으렴, 얘야. 이름이 뭐니?"

"발레리아요."

브루노가 머리에 먼지를 뒤집어쓴 채 계산대 밑에서 나왔다. 발레리아는 브루노를 보더니 더 빨개졌다. 브루노도 연대감에서인지 같이 빨개졌는데, 이유는 몰랐다.

발레리아는 앉고 싶어 하지 않았다. 아이가 숨도 안 쉬고 아주 빠르게 설명한 바로는, 문장 하나가 필요했다. 딱 하나. 사실은 세 단어였다(스페인어로는 두 단어). 이미 알고 있고, 세상 사람 모두가 알고 있고, 모든 노래와 모든 영화에 나오는데, 자기는 말하지 못하는 말.

브루노의 휴대폰이 계산대 위에서 진동했다. 화면에 *엄마*라고 떠 있었다. 브루노는 받지 않고 휴대폰을 뒤집어 놓았다. 발레리아는 그걸 보고도 아무 말 하지 않았다.

"'사랑해.'" 브루노가 말했다. 누군가는 말해야 했으니까.

발레리아는 브루노가 자기를 떠밀기라도 한 것처럼 쳐다봤다.

"쉿!"

"여기 없잖아. 그게 누구든."

"이름은 디에고야." 아이가 말하고는 두 손으로 얼굴을 가렸다. "화학 시간에 내 뒤에 앉아. 나한테 계산기가 있는데도 자기 계산기를 빌려줘. 그게 아무 의미 없다는 건 나도 알아."

"내가 보기엔 의미가 꽤 큰데." 레메디오스 할머니가 말했다.

발레리아가 드디어 앉았다. 아이는 휴대폰을 꺼내 할머니에게 보여 주었다. 상처를 보여 주는 사람처럼.

"보세요. 이게 그 메시지예요. 마흔세 번 썼어요. 세어 봤어요. 쓰고, 읽고, 지워요. 끝에 마침표를 찍으면 화난 것 같아요. 하트를 붙이면 열두 살 같아요. 아무것도 안 붙이면 아무래도 상관없는 것 같아요."

"직접 말하는 건?" 브루노가 물었다.

"직접 말하는 건 연습해. 학교 화장실 거울 앞에서. 완벽하게 돼. 그러다 걔가 '안녕' 하면 나는 '숙제 했어?' 해. 나는 숙제 했어. 나는 늘 숙제를 해."

브루노는 웃고 싶었지만, 발레리아가 휴대폰을 꽉 쥐고 있는 모습 때문에 웃을 수가 없었다. 선반 위에서 자고 있던 코마가 아주 느긋하게 내려와 가게를 가로지르더니, 발레리아 바로 앞 계산대 위로 올라갔다. 코마는 앉아서 아이를 바라봤다.

"벌써 너를 골랐구나." 할머니가 말했다. "좋은 징조야."

"여기선 돈을 안 받는다는 거 알지?" 할머니가 덧붙였다. "문장은 진짜인 무언가로 값을 치러."

발레리아는 한참 뒤에야 대답했다. 머리에서 연필을 빼 손가락 사이로 빙빙 돌렸다.

"싫다고 할까 봐 무서운 게 아니에요." 마침내 아이가 말했다. "다들 그렇게 생각하지만요. 친구들은 '싫다고 하면 어떡해?' 그래요. 그런데 그게 아니에요. 좋다고 할까 봐 무서워요. 좋다고 하면 그때부터 진짜가 되잖아요. 진짜가 되면 깨질 수도 있고요. 우리 엄마 아빠도 서로 '사랑해'를 천 번은 했는데 지금은 말도 안 해요."

브루노는 연필깎이 찾던 걸 멈췄다. 아무 특별할 것 없는 바닥의 한 점을 쳐다보며 꼼짝 않고 있었다.

"고마워." 레메디오스 할머니가 낮은 목소리로 말했다. "그건 아주 값진 거야."

할머니는 일어나서 위쪽을, 천장에 닿아 있는 맨 윗줄 서랍들을 올려다봤다.

"브루노. 사다리."

"왜 맨날 제일 꺼내기 힘든 서랍에 있어요?"

"중요한 건 절대 손 닿는 높이에 있지 않거든."

브루노가 올라갔다. 사다리가 할 말이라도 있는 것처럼 삐걱거렸다. 할머니가 옆에서 말했다. "왼쪽, 아니, 다른 왼쪽, 그거, 유리 손잡이 달린 거." 브루노가 서랍을 열었다. 안에는 작고 연한 하늘색 봉투가 딱 하나 들어 있었는데, 한쪽 모서리에 초콜릿 같은 얼룩이 묻어 있었다.

브루노는 봉투를 발레리아에게 건넸다. 발레리아는 데기라도 할 것처럼 봉투를 받았다.

"여기서 읽지 마." 할머니가 말했다. "메시지로 보내지도 말고. 이 문장은 소리 내서 말하든지, 아예 말하지 말든지야."

"목소리가 떨리면요?"

"그럼 그게 진짜라는 걸 알게 되겠지."

발레리아는 봉투를 가방 앞주머니, 지퍼 달린 칸에 넣고 거의 뛰다시피 나갔다. 문 앞에서 아이가 돌아봤다.

"너는 이름이 뭐야?"

"브루노."

"고마워, 브루노. 먼저 말해 줘서."

그리고 아이는 가 버렸다. 브루노는 문을 바라보고 서 있었다.

"나 아무 말도 안 했는데." 브루노가 중얼거렸다.

"처음 보는 사람 앞에서 '사랑해'를 소리 내서 말했잖니." 할머니가 말했다. "네 나이엔 거의 영웅적인 일이야."

---

다음 날 아침, 브루노가 철제 셔터를 올렸을 때 문 밑으로 밀어 넣은 접힌 종이가 바닥에 떨어져 있었다. 모눈 공책을 찢은 종이였고, 동글동글하고 급한 글씨가 적혀 있었다.

*브루노랑 가게 할머니께:*
*하교 시간에 에스키테 노점들 옆에서 말했어요. 목소리가 엄청 떨렸어요. 걔는 천 년 동안(4초) 아무 말도 안 했어요. 그러더니 자기도 그렇다고, 근데 어떻게 말해야 할지 몰라서 계산기를 빌려준 거래요. 계산기를!!*
*봉투는 한 번도 안 열었어요. 열 필요가 없었어요. 그래도 괜찮은 거죠? 돌려드릴게요.*
*발레리아*
*추신. 브루노: 누가 휴대폰으로 '엄마'라고 전화하면, 좋은 말 한마디 해 줘. 짧아도 돼.*

종이 안에 하늘색 봉투가 봉해진 채로 접혀 들어 있었다.

레메디오스 할머니는 봉투를 집어 잠시 바라보더니, 열지 않고 유리 손잡이 서랍에 다시 넣었다. 이번에는 할머니가 직접 사다리에 올라갔다. 천천히, 브루노가 도와주지 못하게 하면서.

브루노는 종이를 구겼다. 그러고는 계산대 위에 대고 조심스럽게 펴서, 공책 사이에 끼워 넣었다. 그리고 다음 장을 폈다.

*손님 2. 발레리아. 계산: 좋다고 할까 봐 무서움. 하늘색 봉투를 가져감. 안 열어 봄. 돌려줌. 그래도 효과 있었음. 점점 더 말이 안 됨.*

그 아래 구석에, 더 작은 글씨로 *엄마한테 전화하기*라고 적고는, 보는 사람이 아무도 없는데도 엄지로 가렸다.

#### 서랍 2의 봉투

> **사랑해, 말하면서 목소리가 떨려도.**

---

### Cajón 3 · El hombre que llegó tarde a despedirse

Ese jueves Bruno descubrió el cajón número cincuenta y uno, y se dio cuenta de que eso era exactamente lo que faltaba para que se acabara el verano: cincuenta y un días. Lo apuntó en la esquina de su cuaderno, *faltan 51*, y lo rodeó con un círculo. Luego pensó que rodearlo con un círculo lo hacía parecer emocionado, y lo tachó.

—¿Qué tanto escribes? —preguntó su abuela, que estaba pegando con cinta una etiqueta que decía *34* en un cajón que antes decía *43*.

—Inventario.

—Ah, qué bueno. Entonces ya sabes dónde está el sacapuntas.

—Inventario de otras cosas.

Afuera, el mercado de Coyoacán hacía su ruido de mediodía: alguien gritaba "¡pásele, güerita!", alguien afilaba cuchillos con una rueda que silbaba, un perro le ladraba a una moto. Una señora pasó con una canasta de pan dulce en la cabeza y Bruno, sin querer, contó las conchas: once. Ya empezaba a contar todo, como si contar le ayudara a que el verano no se le escapara. La campanita sonó y entró un hombre que no hacía ningún ruido.

Tendría unos cincuenta y tantos. Camisa planchada, de esas que alguien plancha para un evento, y una corbata negra que ya se había aflojado. Llevaba un ramito de cempasúchil en la mano, aunque no era temporada. Bruno no sabía de dónde lo había sacado.

—¿Se puede? —dijo el hombre.

—Ya está adentro —contestó Doña Remedios—. Así que se puede.

Se llamaba Héctor. Manejaba un camión de carga entre Querétaro y la Ciudad de México desde hacía veintiocho años. Y su mejor amigo, Rodolfo, el que le había enseñado a manejar, el que le había prestado para el enganche de la casa, el que le decía "compadre" aunque nunca bautizaron a nadie juntos, se había muerto el domingo.

—Lo enterramos ayer —dijo—. Hoy es el segundo día del rosario. Faltan siete.

—Lo siento mucho —dijo la abuela.

Bruno no sabía qué hacer con las manos, así que acarició a Coma, que se dejó, y eso ya era raro.

—Yo no llegué —siguió Héctor—. Su esposa me llamó el sábado en la noche. "Vente, Héctor, ya no le queda mucho". Yo estaba en Querétaro. Manejé como loco. Llegué al hospital a las cinco y cuarenta. Él se fue a las cinco y veinte. Veinte minutos.

—El tráfico —dijo Bruno, porque le pareció lo amable.

Héctor lo miró, y Bruno supo que había dicho algo equivocado, aunque no sabía qué.

—Eso dije yo también —contestó el hombre—. A la esposa, a los hijos, al padre en la misa. El tráfico en la entrada de Periférico. Todos me dieron palmadas en la espalda. "No es tu culpa, compadre, nadie le gana al Periférico".

—¿Y qué le falta? —preguntó Doña Remedios.

—Despedirme. En el rosario, el último día, la familia pide que alguien diga unas palabras. Me pidieron a mí. Y yo no tengo palabras. Tengo puras disculpas.

La abuela asintió despacio y le acercó un vaso de agua de jamaica, del garrafón que siempre había junto a la caja.

—Usted ya sabe que aquí no se cobra con dinero.

—Me dijeron. Con algo verdadero.

Héctor bebió el agua entera. Se limpió el bigote con el dorso de la mano. Coma se levantó, dio una vuelta y se acostó en el mostrador, justo entre él y la abuela, de lado, con las patas estiradas, ocupando todo.

—No fue el tráfico —dijo Héctor—. Llegué a las cinco y quince. Estacioné el camión en la calle de atrás. Y me quedé ahí. Con el motor apagado, con las manos en el volante. Veinticinco minutos. No quería verlo así. Flaco, con tubos, sin su risa. Pensé: si no entro, todavía es el Rodolfo de antes. Pensé que iba a entrar en cinco minutos. Luego en cinco más. Cuando entré, ya se había ido.

Nadie dijo nada. Afuera, el afilador pasó otra vez, silbando.

—Él me habría dicho que era un cobarde —añadió Héctor, y casi se rio—. Me lo habría dicho con cariño, pero me lo habría dicho.

—Gracias —dijo Doña Remedios—. Eso pesa mucho. Se lo agradezco.

Fue a los cajones del lado de la ventana, a los que les daba el sol en la tarde y tenían la madera más clara. Abrió uno a la altura de su pecho. Sacó un sobre blanco, sencillo, con una estampilla vieja pegada al revés.

—Este se lee en el rosario, en voz alta, delante de todos. No antes. Y luego dígales lo que me dijo a mí.

—¿Lo del camión?

—Lo del camión.

Héctor guardó el sobre en la bolsa de la camisa, la que queda sobre el corazón, y se fue con su ramito de cempasúchil, más despacio de lo que había llegado.

---

Pasaron ocho días. Bruno había dejado de pensar en Héctor, o eso se decía, cuando una tarde entró el mismo hombre, sin corbata, con una camiseta de un equipo de fútbol de Querétaro que le quedaba chica.

—Era de él —explicó, señalándose el pecho—. La señora me la dio. Dice que siempre le quedó chica a él también.

Contó que en el último rosario había leído la frase del sobre y que luego, sin papel, había contado lo del camión. Lo de los veinticinco minutos. Que esperaba que la familia lo mirara feo. Que la esposa de Rodolfo se había levantado, había cruzado la sala y le había dicho: "Él también se estacionaba en la calle de atrás cuando su papá estaba en el hospital. Se quedaba media hora. Me lo contó una vez. Ustedes dos eran igualitos".

—Y luego me abrazó —dijo Héctor—. Y yo, que no lloro desde que tenía nueve años, pues… lloré en el rosario, como debe ser.

No compró nada. Antes de irse, sacó de la bolsa de la camiseta otro sobre, más pequeño que el que se había llevado, con el papel arrugado de haberlo doblado y desdoblado muchas veces. Se acercó a la pared, miró los cajones con atención, como si leyera algo que Bruno no veía, y metió el sobre en un cajón de la fila de en medio. Luego lo cerró con cuidado.

—Para el que llegue tarde después de mí —le dijo a la abuela.

Ella asintió como si eso fuera lo más normal del mundo.

Cuando se fue, Bruno se quedó mirando el cajón.

—¿Qué metió?

—Correo.

—¿Correo para quién?

—Para quien lo necesite.

—Abuela, eso no es una respuesta. Eso es un horóscopo.

Ella se rio, una risa corta, y siguió pegando etiquetas. Bruno se quedó un rato frente al cajón de en medio, con la mano en el bolsillo, sin abrirlo. Le dio la impresión de que la madera estaba tibia.

Bruno abrió su cuaderno.

*Cliente 3. Héctor, chofer de camión. Pagó con: 25 minutos en la calle de atrás. Se llevó un sobre blanco. Regresó con una camiseta chica y DEJÓ un sobre. ¿La gente también trae sobres? Preguntar. (Ya pregunté. Contestó horóscopo.)*

Más abajo vio el *faltan 51* tachado. Lo miró un rato. Luego escribió al lado, muy chiquito: *ojalá fueran más*. Y cerró el cuaderno de golpe, como si eso lo hubiera escrito otra persona.

#### El sobre del cajón 3

> ### Llegué tarde al adiós, pero no al cariño.
> *I was late for the goodbye, but not for the love.*

#### 한국어 번역 (검토용)

### 서랍 3 · 작별 인사에 늦은 남자

그 목요일, 브루노는 쉰한 번째 서랍을 발견했고, 그게 여름이 끝나기까지 남은 날수와 정확히 같다는 걸 깨달았다. 쉰하루. 공책 구석에 *51일 남음*이라고 적고 동그라미를 쳤다. 그러다 동그라미를 치니까 신난 것처럼 보인다는 생각이 들어서 줄을 그어 지웠다.

"뭘 그렇게 적니?" 할머니가 물었다. 예전엔 *43*이라고 쓰여 있던 서랍에 *34*라고 쓴 라벨을 테이프로 붙이고 있었다.

"재고 조사요."

"아, 잘됐네. 그럼 연필깎이 어딨는지 알겠구나."

"다른 것들 재고 조사요."

밖에서는 코요아칸 시장이 한낮의 소리를 내고 있었다. 누군가는 "어서 와요, 아가씨!" 하고 외치고, 누군가는 휘파람 소리를 내는 숫돌로 칼을 갈고, 개 한 마리가 오토바이를 보고 짖었다. 한 아주머니가 머리에 단빵 바구니를 이고 지나갔고, 브루노는 저도 모르게 콘차 빵을 셌다. 열한 개. 브루노는 요즘 뭐든 세기 시작했다. 세면 여름이 덜 빠져나갈 것처럼. 종이 울리고, 아무 소리도 내지 않는 남자가 들어왔다.

쉰 몇 살쯤 돼 보였다. 행사가 있어서 누군가 다려 준 것 같은 빳빳한 셔츠에, 이미 느슨해진 검은 넥타이를 매고 있었다. 철도 아닌데 손에 셈파수칠(금잔화) 꽃다발을 들고 있었다. 브루노는 그걸 어디서 구했는지 알 수 없었다.

"들어가도 될까요?" 남자가 말했다.

"벌써 들어오셨잖아요." 레메디오스 할머니가 대답했다. "그러니 되는 거죠."

남자의 이름은 엑토르였다. 28년째 케레타로와 멕시코시티 사이를 화물 트럭으로 오갔다. 그리고 그의 가장 친한 친구 로돌포가 일요일에 세상을 떠났다. 운전을 가르쳐 준 사람, 집 계약금을 빌려준 사람, 함께 누구의 대부가 되어 준 적도 없는데 늘 그를 "콤파드레"라고 불러 준 사람이었다.

"어제 묻었어요." 엑토르가 말했다. "오늘이 묵주 기도 둘째 날이에요. 이레 남았어요."

"정말 안됐어요." 할머니가 말했다.

브루노는 손을 어떻게 해야 할지 몰라서 코마를 쓰다듬었다. 코마는 가만히 있었는데, 그것부터가 이상한 일이었다.

"나는 제때 못 갔어요." 엑토르가 말을 이었다. "토요일 밤에 그 친구 아내가 전화했어요. '와요, 엑토르, 이제 얼마 안 남았어요.' 나는 케레타로에 있었어요. 미친 듯이 달렸죠. 병원에 5시 40분에 도착했어요. 그 친구는 5시 20분에 갔어요. 20분."

"차가 막혀서요." 브루노가 말했다. 그게 친절한 말 같았다.

엑토르가 브루노를 쳐다봤다. 브루노는 자기가 뭔가 잘못 말했다는 걸 알았다. 뭘 잘못 말했는지는 몰랐지만.

"나도 그렇게 말했지." 남자가 대답했다. "아내한테도, 아이들한테도, 미사 때 신부님한테도. 페리페리코 입구가 막혀서. 다들 내 등을 두드려 줬어. '자네 잘못 아니야, 콤파드레, 페리페리코는 아무도 못 이겨.'"

"그럼 뭐가 부족하세요?" 레메디오스 할머니가 물었다.

"작별 인사요. 묵주 기도 마지막 날에 가족이 누군가에게 몇 마디 해 달라고 부탁해요. 나한테 부탁했어요. 그런데 나한텐 할 말이 없어요. 변명밖에 없어요."

할머니는 천천히 고개를 끄덕이고, 계산대 옆에 늘 놓여 있는 큰 병에서 히비스커스 물을 한 잔 따라 건넸다.

"여기선 돈으로 값을 받지 않는다는 거 아시죠."

"들었어요. 진짜인 무언가로."

엑토르는 물을 한 번에 다 마셨다. 손등으로 콧수염을 닦았다. 코마가 일어나 한 바퀴 돌더니, 엑토르와 할머니 사이 계산대 위에 옆으로 드러누웠다. 다리를 쭉 뻗고, 자리를 다 차지하고.

"차가 막힌 게 아니었어요." 엑토르가 말했다. "5시 15분에 도착했어요. 트럭을 병원 뒷골목에 세웠어요. 그리고 거기 있었어요. 시동을 끄고, 핸들에 손을 올린 채로. 25분 동안. 그 친구를 그런 모습으로 보고 싶지 않았어요. 말라서, 관을 꽂고, 웃음도 없이. 이런 생각을 했어요. 안 들어가면 아직은 예전의 로돌포라고. 5분 뒤엔 들어가야지 했어요. 그다음엔 5분만 더. 들어갔을 땐 벌써 가고 없었어요."

아무도 말하지 않았다. 밖에서 칼 가는 사람이 휘파람 소리를 내며 다시 지나갔다.

"그 친구라면 나보고 겁쟁이라고 했을 거예요." 엑토르가 덧붙이고는 거의 웃을 뻔했다. "다정하게 말했겠지만, 그래도 말은 했을 거예요."

"고맙습니다." 레메디오스 할머니가 말했다. "아주 무거운 거네요. 감사히 받을게요."

할머니는 창문 쪽 서랍들로 갔다. 오후에 해가 들어서 나무 색이 더 밝은 서랍들이었다. 가슴 높이의 서랍 하나를 열었다. 낡은 우표가 거꾸로 붙어 있는 소박한 흰 봉투를 꺼냈다.

"이건 묵주 기도에서, 모두 앞에서 소리 내서 읽으세요. 그 전에 열지 말고요. 그다음에 나한테 한 이야기를 그 사람들한테도 하세요."

"트럭 얘기를요?"

"트럭 얘기를요."

엑토르는 봉투를 셔츠 주머니, 심장 위에 있는 주머니에 넣고, 금잔화 꽃다발을 들고 올 때보다 천천히 떠났다.

---

여드레가 지났다. 브루노는 엑토르 생각을 그만했다고, 적어도 스스로 그렇게 말하고 있었는데, 어느 오후에 같은 남자가 들어왔다. 넥타이 없이, 몸에 작은 케레타로 축구팀 티셔츠를 입고.

"그 친구 거예요." 그가 자기 가슴을 가리키며 설명했다. "부인이 줬어요. 그 친구한테도 늘 작았대요."

엑토르는 마지막 묵주 기도에서 봉투의 문장을 읽었고, 그다음엔 종이도 없이 트럭 이야기를 했다고 말했다. 25분 이야기를. 가족들이 자기를 나쁘게 볼 줄 알았다고. 그런데 로돌포의 아내가 일어나서 방을 가로질러 와서는 이렇게 말했다고. "그 사람도 자기 아버지가 병원에 있을 때 뒷골목에 차를 세웠어요. 30분 동안 있었대요. 한 번 얘기해 준 적이 있어요. 두 사람은 똑같았어요."

"그러고는 나를 안아 줬어요." 엑토르가 말했다. "아홉 살 이후로 운 적 없는 내가, 그러니까… 묵주 기도에서 울었어요. 그래야 하는 대로."

그는 아무것도 사지 않았다. 떠나기 전에 티셔츠 주머니에서 봉투를 하나 더 꺼냈다. 가져갔던 것보다 작고, 여러 번 접었다 폈다 해서 종이가 구겨진 봉투였다. 그는 벽으로 다가가 브루노는 보지 못하는 무언가를 읽듯 서랍들을 유심히 보더니, 가운데 줄 서랍 하나에 봉투를 넣었다. 그리고 조심스럽게 닫았다.

"나 다음에 늦게 오는 사람한테." 그가 할머니에게 말했다.

할머니는 그게 세상에서 제일 평범한 일인 것처럼 고개를 끄덕였다.

그가 떠나자 브루노는 그 서랍을 바라보았다.

"뭘 넣은 거예요?"

"편지."

"누구한테 가는 편지요?"

"필요한 사람한테."

"할머니, 그건 대답이 아니에요. 그건 별자리 운세예요."

할머니는 짧게 웃고는 계속 라벨을 붙였다. 브루노는 주머니에 손을 넣은 채 가운데 줄 서랍 앞에 한동안 서 있었다. 열지는 않았다. 나무가 따뜻한 것 같은 느낌이 들었다.

브루노는 공책을 폈다.

*손님 3. 엑토르, 트럭 기사. 계산: 뒷골목에서 보낸 25분. 흰 봉투를 가져감. 작은 티셔츠를 입고 다시 와서 봉투를 두고 감. 사람들이 봉투를 가져오기도 함? 물어보기. (물어봄. 대답: 별자리 운세.)*

그 아래로 줄 그어 지운 *51일 남음*이 보였다. 브루노는 그걸 한참 바라봤다. 그러고는 옆에 아주 작게 적었다. *더 많았으면 좋겠다.* 그리고 다른 사람이 쓰기라도 한 것처럼 공책을 탁 덮었다.

#### 서랍 3의 봉투

> **작별 인사엔 늦었지만, 사랑엔 늦지 않았어.**

---

### Cajón 4 · La mamá que no sabía decir "estoy cansada"

Lupita entró a la tienda como entra una tormenta: primero el ruido, luego el viento, y al final uno se da cuenta de que ya está todo mojado.

El ruido eran tres niños. El viento era Lupita, con dos bolsas del mercado en cada mano, un manojo de cilantro asomándose de una y una piña entera en la otra. Lo mojado fue el niño más chico, que traía un vaso de agua de horchata y lo derramó en el primer escalón.

—¡Tadeo! —dijo Lupita—. Perdón, señora, perdón. Ahorita lo limpio. ¿Tiene un trapo? Yo lo limpio. Mía, no toques eso. Leo, suelta a la gata.

Leo soltó a la gata. Coma subió al cajón más alto que pudo alcanzar de un salto y desde ahí miró a la familia con el desprecio de una reina en el exilio.

Bruno trajo el trapo. Lupita ya estaba de rodillas limpiando antes de que él llegara. Tendría treinta y tantos años, el pelo recogido en una cola con una liga de las que se usan para los billetes, y la cara de alguien que había dormido en pedazos.

—Tengo una fonda —explicó desde el suelo, sin que nadie le preguntara—. Aquí en la calle de Abasolo. Abro a las siete. Hago desayunos, comida corrida y los jueves pozole. Mi esposo me ayuda los fines de semana. Mi suegra viene los martes. Bueno, viene a decirme cómo hacer el pozole. Yo hago el pozole.

—Siéntese, mija —dijo Doña Remedios.

—No, si ya me voy. Nada más vine porque… —Lupita se quedó callada, con el trapo en la mano—. No sé por qué vine. Pasé muchas veces por aquí. Hoy entré.

Mientras tanto, la niña, Mía, había descubierto los cajones. Abría uno, lo cerraba, abría otro. Bruno la siguió para que no rompiera nada. Mía llegó detrás del mostrador, a un cajón que Bruno no había notado nunca: más oscuro que los demás, sin número y sin manija: solo un agujerito redondo para meter el dedo.

—Ese no tiene agarradera —dijo Mía, metiendo el dedo.

—A ver, déjame —dijo Bruno, y metió el dedo en el agujerito. Sintió curiosidad, de pronto, una curiosidad enorme. Jaló un poquito.

—Bruno. Ese no.

La voz de su abuela no fue fuerte. Fue otra cosa. Fue una voz que Bruno no le había oído nunca, dura y quieta como una piedra en el río. Sacó el dedo como si quemara.

—Perdón —dijo.

Doña Remedios cerró los ojos un segundo. Cuando los abrió, ya era otra vez ella.

—Ese es mío —dijo, más suave—. Ven, Mía, aquí hay unos botones que nadie usa. Puedes ordenarlos por colores.

Mía se sentó en el suelo con la caja de botones. Tadeo se durmió de golpe sobre una de las bolsas del mercado, con la cara pegada a la piña. Leo se puso a ver los videos del celular de su mamá. Por primera vez desde que entraron, hubo silencio.

Lupita miró ese silencio como si fuera un plato que no había pedido.

—Ya sabe cómo se paga aquí, ¿verdad? —dijo la abuela.

—Algo verdadero —dijo Lupita—. Mi comadre me contó. Vino el año pasado, por lo de su papá.

—¿Y qué frase busca?

Lupita se rio, una risa cansada.

—Una muy fácil. Dos palabras. "Estoy cansada". Ya. Eso es todo. Y no me sale. Mi esposo me pregunta "¿cómo estás?" y le digo "bien, ¿y tú?". Mi suegra me pregunta "¿no estás cansada, mija?", y le digo "no, cómo cree". Mis hijos no preguntan, pero me miran, y les sonrío. Soy muy buena sonriendo. Me podrían dar un premio.

Bruno, que estaba recogiendo los botones que Mía tiraba fuera de la caja, se quedó quieto.

—Y lo verdadero —dijo Lupita, más bajo, mirando a Tadeo dormido— es que a veces, cuando voy al mercado, me quedo en el carro en el estacionamiento. Diez minutos. Pongo el celular en la oreja para que parezca que estoy hablando con alguien, por si pasa un conocido. Y no hablo con nadie. Nada más me quedo ahí. Y un día, uno solo, pensé en arrancar y no regresar. Nada más un ratito. Llegar a la carretera y ver qué se sentía. No lo hice. Pero lo pensé. Y desde ese día me da miedo decir "estoy cansada", porque siento que si lo digo voy a decir lo otro también.

Bruno sintió algo en el estómago, como cuando el elevador baja de repente. Pensó en un coche con el motor apagado afuera de una casa en Guadalajara, y dejó de pensar. Bajó la vista a los botones. Los separó por colores, rápido, todos los rojos juntos.

Coma bajó del cajón alto. Cruzó por encima de Bruno, saltó al mostrador y se acostó frente a Lupita, panza arriba, cosa que nunca hacía con nadie.

—Gracias, mija —dijo Doña Remedios—. Esto se lo agradezco mucho. Y le digo una cosa gratis, que no se cobra: pensarlo no es hacerlo. Pensarlo es avisar.

Lupita se limpió la cara con el mismo trapo con que había limpiado la horchata, y luego se dio cuenta, y se rio de verdad.

La abuela fue a los cajones de abajo, los que estaban junto al piso, y abrió uno pequeño, con olor a canela. Sacó un sobre amarillo, gordito.

—Este no es para su esposo, ni para su suegra —dijo—. Primero léalo usted. En el carro, en el estacionamiento. En sus diez minutos.

—¿Y luego?

—Luego le va a dar menos miedo decir lo demás.

---

El domingo siguiente, la abuela le dijo a Bruno que se pusiera una camisa con botones porque iban a comer fuera.

—¿A dónde?

—A la calle de Abasolo.

La fonda de Lupita tenía mesas de plástico rojo y manteles de cuadritos, y un letrero nuevo en la puerta, escrito con plumón grueso: *DOMINGOS: LA SEÑORA DESCANSA. COCINA EL SEÑOR. PACIENCIA.*

Adentro olía a frijoles y un poco a quemado. El esposo de Lupita, un hombre enorme con un mandil de flores que claramente no era suyo, iba de la cocina a las mesas con una cara de concentración total. Leo tomaba las órdenes en una libreta. Mía repartía servilletas, una por persona, muy seria. Tadeo estaba sentado en el mostrador comiéndose una tortilla sin nada.

Lupita estaba en una mesa del fondo, sola, con un café de olla y una revista. Tenía los pies sobre otra silla. Cuando los vio, levantó la mano y sonrió, y no era la sonrisa de premio. Era una sonrisa más chiquita y más de verdad.

—Las enchiladas tardan —les avisó—. Mucho. Hoy no es mi problema.

Las enchiladas tardaron cuarenta minutos y estaban un poco saladas. La abuela dijo que eran las mejores que había comido en el año.

—Joaquín cocinaba los domingos —le dijo a Bruno en voz baja, mientras el señor del mandil de flores regresaba a la cocina tropezándose con una silla—. Muy mal. Le salía todo con sal. Yo me ponía los pies en una silla y me comía todo.

Era la primera vez que Bruno la oía decir el nombre de su abuelo. Quiso preguntar algo, pero no supo qué, y se comió su enchilada.

Esa noche escribió:

*Cliente 4. Lupita, fonda de Abasolo. Pagó con: los diez minutos en el carro, y lo otro. Se llevó un sobre amarillo con olor a canela. Ahora los domingos descansa. Enchiladas: saladas. La abuela dice que el abuelo cocinaba así.*

*Nota: el cajón sin número es de ella. No tocar. No volver a tocar.*

Y abajo, después de pensarlo mucho: *¿ma también se queda en el carro?* Esa línea no la tachó, pero arrancó la esquina de la hoja, la dobló en cuatro y la metió en la bolsa del pantalón.

#### El sobre del cajón 4

> ### Estoy cansada, y eso no me hace quererte menos.
> *I'm tired, and that doesn't make me love you any less.*

#### 한국어 번역 (검토용)

### 서랍 4 · "나 지쳤어"라고 말할 줄 모르던 엄마

루피타는 폭풍이 들이닥치듯 가게에 들어왔다. 먼저 소리, 그다음엔 바람, 그리고 마지막엔 이미 모든 게 젖어 버렸다는 걸 깨닫게 되는 식으로.

소리는 아이 셋이었다. 바람은 루피타였다. 양손에 시장 봉지를 두 개씩 들었는데, 한 봉지에서는 고수 한 다발이 삐져나와 있었고 다른 봉지에는 파인애플이 통째로 들어 있었다. 젖은 건 막내 때문이었다. 오르차타 한 컵을 들고 와서 첫 계단에 쏟았다.

"타데오!" 루피타가 말했다. "죄송해요, 할머니, 죄송해요. 금방 닦을게요. 걸레 있으세요? 제가 닦을게요. 미아, 그거 만지지 마. 레오, 고양이 놔줘."

레오가 고양이를 놓아주었다. 코마는 한 번에 뛰어오를 수 있는 가장 높은 서랍 위로 올라가, 거기서 망명 중인 여왕 같은 경멸의 눈빛으로 가족을 내려다보았다.

브루노가 걸레를 가져왔다. 브루노가 닿기도 전에 루피타는 벌써 무릎을 꿇고 닦고 있었다. 서른 몇 살쯤 돼 보였고, 지폐 묶을 때 쓰는 고무줄로 머리를 하나로 묶었으며, 잠을 토막토막 잔 사람의 얼굴이었다.

"식당을 해요." 누가 묻지도 않았는데 루피타가 바닥에서 설명했다. "여기 아바솔로 거리에서요. 7시에 열어요. 아침 메뉴, 정식, 그리고 목요일엔 포솔레를 해요. 남편은 주말에 도와줘요. 시어머니는 화요일마다 오세요. 그러니까, 포솔레를 어떻게 만드는지 알려 주러 오세요. 포솔레는 제가 만들어요."

"앉아요, 새댁." 레메디오스 할머니가 말했다.

"아니에요, 이제 가야죠. 그냥 온 건데…" 루피타가 걸레를 손에 든 채 말을 멈췄다. "왜 왔는지 모르겠어요. 여기 앞을 여러 번 지나갔어요. 오늘은 들어왔네요."

그동안 딸 미아가 서랍들을 발견했다. 하나를 열고, 닫고, 다른 걸 열었다. 브루노는 아이가 아무것도 깨뜨리지 않게 따라다녔다. 미아는 계산대 뒤로 들어가 브루노가 한 번도 눈여겨본 적 없는 서랍 앞에 섰다. 다른 서랍들보다 색이 어둡고, 번호도 손잡이도 없이, 손가락을 넣는 동그란 구멍 하나만 뚫린 서랍이었다.

"이건 손잡이가 없어." 미아가 손가락을 넣으며 말했다.

"어디 봐, 비켜 봐." 브루노가 말하고 구멍에 손가락을 넣었다. 갑자기 호기심이 생겼다. 어마어마한 호기심이. 브루노는 살짝 당겼다.

"브루노. 그건 안 돼."

할머니의 목소리는 크지 않았다. 다른 무엇이었다. 브루노가 한 번도 들어 본 적 없는 목소리였다. 강물 속 돌처럼 단단하고 고요한 목소리. 브루노는 데기라도 한 것처럼 손가락을 뺐다.

"죄송해요." 브루노가 말했다.

레메디오스 할머니가 잠깐 눈을 감았다. 눈을 떴을 때는 다시 원래의 할머니였다.

"그건 내 거야." 할머니가 더 부드럽게 말했다. "이리 오렴, 미아. 여기 아무도 안 쓰는 단추들이 있단다. 색깔별로 정리해도 돼."

미아는 단추 상자를 들고 바닥에 앉았다. 타데오는 시장 봉지 하나에 기대 파인애플에 얼굴을 붙인 채 갑자기 잠들어 버렸다. 레오는 엄마 휴대폰으로 영상을 보기 시작했다. 들어온 뒤 처음으로 조용해졌다.

루피타는 그 조용함을 주문하지도 않은 음식을 보듯 바라봤다.

"여기서 어떻게 값을 치르는지 알죠?" 할머니가 말했다.

"진짜인 무언가요." 루피타가 말했다. "친구가 얘기해 줬어요. 작년에 왔대요, 아버지 일 때문에."

"그럼 어떤 문장을 찾아요?"

루피타가 지친 웃음을 웃었다.

"아주 쉬운 거요. 두 마디. '나 지쳤어.' 그게 다예요. 그런데 그게 안 나와요. 남편이 '어때?' 하고 물으면 '괜찮아, 당신은?' 해요. 시어머니가 '지치지 않니, 얘야?' 하고 물으면 '아뇨, 무슨 말씀을요' 해요. 애들은 안 물어보는데, 저를 쳐다봐요. 그럼 웃어 줘요. 저 웃는 거 정말 잘해요. 상을 줘도 될 정도예요."

미아가 상자 밖으로 던지는 단추를 줍고 있던 브루노가 그대로 멈췄다.

"그리고 진짜인 건요." 루피타가 잠든 타데오를 바라보며 더 낮게 말했다. "가끔 시장에 가면 주차장에서 차 안에 그냥 있어요. 10분 동안. 아는 사람이 지나갈까 봐 누구랑 통화하는 것처럼 휴대폰을 귀에 대고요. 아무하고도 통화 안 해요. 그냥 거기 있어요. 그리고 어느 날, 딱 하루, 시동 걸고 안 돌아가면 어떨까 생각했어요. 잠깐만요. 고속도로까지 가서 어떤 기분인지 보고 싶었어요. 안 했어요. 그래도 생각은 했어요. 그날부터 '나 지쳤어'라고 말하는 게 무서워요. 그 말을 하면 그 다른 말까지 해 버릴 것 같아서요."

브루노는 엘리베이터가 갑자기 내려갈 때처럼 배 속에서 뭔가가 쑥 꺼지는 걸 느꼈다. 과달라하라의 어느 집 앞에 시동을 끈 채 서 있던 차가 떠올랐다. 그리고 생각을 멈췄다. 브루노는 단추로 눈을 내렸다. 빠르게 색깔별로 나눴다. 빨간 것들을 전부 한데 모았다.

코마가 높은 서랍에서 내려왔다. 브루노 위를 건너 계산대로 뛰어올라, 루피타 앞에 배를 드러내고 누웠다. 누구에게도 하지 않던 짓이었다.

"고마워요, 새댁." 레메디오스 할머니가 말했다. "정말 고맙게 받을게요. 그리고 값 안 받는 거 하나 공짜로 알려 줄게요. 생각하는 건 하는 게 아니에요. 생각하는 건 알리는 거예요."

루피타는 오르차타를 닦았던 바로 그 걸레로 얼굴을 닦다가, 그걸 깨닫고는 진짜로 웃었다.

할머니는 바닥 가까이 있는 아래쪽 서랍들로 가서, 계피 냄새가 나는 작은 서랍 하나를 열었다. 통통한 노란 봉투를 꺼냈다.

"이건 남편한테도, 시어머니한테도 아니에요." 할머니가 말했다. "먼저 새댁이 읽어요. 차 안에서, 주차장에서. 그 10분 동안."

"그다음엔요?"

"그다음엔 나머지 말을 하는 게 덜 무서울 거예요."

---

다음 일요일, 할머니는 브루노에게 밖에서 점심을 먹을 거니까 단추 달린 셔츠를 입으라고 했다.

"어디로요?"

"아바솔로 거리."

루피타의 식당에는 빨간 플라스틱 테이블과 체크무늬 식탁보가 있었고, 문에는 굵은 마커로 쓴 새 안내문이 붙어 있었다. *일요일: 사모님은 쉽니다. 요리는 사장님이 합니다. 인내심을 가져 주세요.*

안에서는 콩 냄새와 약간 탄 냄새가 났다. 루피타의 남편은 몸집이 아주 큰 남자였는데, 누가 봐도 자기 것이 아닌 꽃무늬 앞치마를 두르고 완전히 집중한 얼굴로 부엌과 테이블 사이를 오가고 있었다. 레오는 수첩에 주문을 받았다. 미아는 아주 진지하게 한 사람당 하나씩 냅킨을 나눠 주었다. 타데오는 계산대에 앉아 아무것도 안 올린 토르티야를 먹고 있었다.

루피타는 안쪽 테이블에 혼자 앉아 카페 데 오야(계피 커피)와 잡지를 앞에 두고 있었다. 두 발은 다른 의자 위에 올려 두었다. 두 사람을 보자 손을 들고 웃었는데, 그건 상 받을 만한 웃음이 아니었다. 더 작고 더 진짜인 웃음이었다.

"엔칠라다 늦게 나와요." 루피타가 미리 알려 주었다. "아주 늦게요. 오늘은 내 문제가 아니에요."

엔칠라다는 40분 걸려서 나왔고, 조금 짰다. 할머니는 올해 먹은 것 중 최고라고 했다.

"호아킨이 일요일마다 요리를 했단다." 꽃무늬 앞치마 아저씨가 의자에 걸려 비틀거리며 부엌으로 돌아가는 동안, 할머니가 브루노에게 작게 말했다. "아주 못했어. 뭐든 짰지. 나는 의자에 발을 올리고 다 먹었어."

브루노가 할머니 입에서 할아버지 이름을 들은 건 처음이었다. 뭔가 묻고 싶었지만 뭘 물어야 할지 몰라서, 엔칠라다를 먹었다.

그날 밤 브루노는 이렇게 적었다.

*손님 4. 루피타, 아바솔로 거리 식당. 계산: 차 안의 10분, 그리고 그 다른 생각. 계피 냄새 나는 노란 봉투를 가져감. 이제 일요일엔 쉼. 엔칠라다: 짬. 할머니 말로는 할아버지도 그렇게 요리했음.*

*메모: 번호 없는 서랍은 할머니 거. 만지지 말 것. 다시는 만지지 말 것.*

그리고 그 아래에, 한참 고민한 끝에: *엄마도 차 안에 있을까?* 그 줄은 지우지 않았다. 대신 종이 귀퉁이를 찢어 네 번 접고 바지 주머니에 넣었다.

#### 서랍 4의 봉투

> **나 지쳤어. 그래도 그게 너를 덜 사랑한다는 뜻은 아니야.**

---

### Cajón 5 · El mariachi sin su última canción

Primero se oyó el guitarrón. Venía de la calle, grave y redondo, como si alguien estuviera bajando una escalera muy despacio con un barril. Bruno se asomó por la ventana. En la banqueta había un señor de traje de charro gris, con botones de plata que ya no brillaban y un sombrero en la mano que tenía una abolladura en el ala.

El señor tocó tres notas más, frente a la puerta, como quien toca el timbre. Luego entró.

—Buenas tardes —dijo—. Salvador Medina, para servirle. Me dicen Chava. Toqué treinta y nueve años en Garibaldi y once en restaurantes de Insurgentes, que es casi lo mismo pero con aire acondicionado.

—Pásele, don Chava —dijo Doña Remedios, que por alguna razón no parecía sorprendida de que un mariachi entrara tocando—. Bruno, la silla buena.

—¿Cuál es la silla buena?

—La que no tiene clavos.

Bruno encontró la silla que no tenía clavos. Don Chava se sentó con el guitarrón entre las rodillas, abrazado, como se abraza a un perro grande. Coma, que odiaba los ruidos fuertes, en lugar de esconderse se subió al mostrador y se sentó muy derecha, con las orejas para adelante.

—Me retiro en tres semanas —dijo don Chava—. El sábado, en tres semanas, en el Jardín Centenario, aquí junto a la fuente de los coyotes. Los compañeros me van a hacer una despedida. Me pidieron que cierre yo. Que la última canción la escoja yo.

—Qué honor —dijo la abuela.

—Sí. —Don Chava le dio una palmadita al guitarrón—. El problema es que la canción que quiero tocar no tiene final.

Contó que la había escrito para su esposa, Rosario, hacía treinta años, una noche que llovía en Tlalpan y la luz se había ido en toda la colonia. Que se llamaba *Cuando se va la luz*. Que tenía tres estrofas buenas y un final que nunca le gustó, así que nunca la terminó. Tocaba las canciones de otros todas las noches, para bodas, para quince años, para borrachos que lloraban, y la suya la guardaba.

—¿Me deja? —preguntó, y no esperó la respuesta.

Tocó. La voz le salió más joven que la cara:

*Cuando se va la luz en la colonia,*
*tú prendes una vela y me haces sitio;*
*no sé si es el apagón o es la memoria,*
*pero a oscuras también te reconozco.*

Paró ahí. El último acorde se quedó colgado en el aire de la tienda, entre los cajones, sin saber a dónde ir.

—Y aquí se acaba —dijo don Chava—. Aquí siempre se acaba. Tengo la música del final. Me falta la frase.

Bruno no sabía nada de mariachi. Su papá ponía rock en el carro y su mamá ponía podcasts. Pero sintió que la canción se había quedado a media escalera, y que eso era insoportable.

—¿Y por qué no la terminó cuando ella…? —empezó, y se calló.

—Cuando ella vivía —completó don Chava, sin enojo—. Murió hace seis años. Esa es la pregunta buena, mijo. Esa es la que pago.

Dejó el guitarrón recargado en la silla. Se pasó la mano por el bigote.

—Nunca se la canté —dijo—. Ni una vez. Treinta años. Le canté las de José Alfredo, le canté las de todos, le canté en su cumpleaños con el mariachi completo afuera de la casa. Pero la mía no. Porque me daba vergüenza. Porque las de los otros eran grandes, eran de radio, y la mía era de un señor de Tlalpan que se quedó sin luz. Pensé: cuando esté buena, se la canto. Cuando tenga el final. Y me quedé esperando el final hasta que se me acabó ella.

Coma se acostó en el mostrador. Se estiró hacia el guitarrón, todo lo que pudo, hasta que la punta de su pata tocó la madera.

—Gracias, don Chava —dijo Doña Remedios—. Eso vale más que el guitarrón.

—Ni crea. El guitarrón lo pagué en abonos.

La abuela se rio. Fue a un cajón alto, cerca de una ventana con un vidrio roto que alguien había arreglado con cinta canela. No tuvo que llamar a Bruno ni pedir la escalera; el cajón estaba justo a la altura de su mano, como si la hubiera estado esperando. Sacó un sobre verde, de papel grueso, con el sello de un hotel que ya no existía.

—No lo abra hasta ese sábado —dijo—. Ábralo frente a la fuente, antes de la última estrofa.

—¿Y si no rima?

—Las cosas verdaderas casi nunca riman, don Chava. Usted cántela igual.

---

El sábado de la despedida llovió, porque claro que llovió. Bruno y su abuela llegaron al Jardín Centenario con un paraguas para dos y una bolsa de churros que la abuela dijo que eran "para el ánimo". Había gente bajo los árboles, bajo los toldos de los puestos, alrededor de la fuente. Doce mariachis de trajes grises, negros y blancos estaban de pie en semicírculo, y en medio, don Chava con su guitarrón.

Tocaron dos horas. Tocaron canciones que Bruno conocía sin saber que las conocía, de esas que se oyen en las fiestas de los tíos. La gente cantaba con los ojos cerrados. Un señor bailaba solo con su sombrilla.

La abuela se comió cuatro churros y dijo que eran para el ánimo de Bruno. Bruno se comió dos y no dijo nada, porque tenía la boca llena de azúcar y la cabeza llena de una cosa rara: estaba contento. No sabía desde cuándo no estaba contento sin razón. Una niña con impermeable de rana le pidió a su papá que la cargara para ver al señor del guitarrón, y el papá la cargó aunque le estaba cayendo toda el agua del toldo.

Al final, los compañeros se callaron. Don Chava sacó el sobre verde de adentro del saco, lo abrió con los dedos un poco torpes y lo leyó para él solo, moviendo los labios. Luego se quedó mirando la lluvia un momento.

—Esta canción es mía —le dijo al micrófono—. La escribí para Rosario. Nunca se la canté. Hoy no sé si me oye. Pero ustedes sí.

Tocó las tres estrofas. La gente se quedó callada, el señor de la sombrilla dejó de bailar. Y cuando llegó al lugar donde la canción siempre se acababa, don Chava no paró. Dijo, casi hablando, casi cantando, con el acorde final abajo, sosteniéndolo:

—Una canción no se acaba mientras alguien la siga cantando.

Y luego hizo algo que Bruno no esperaba: le hizo una seña a la gente. Volvió a la primera estrofa. Y la gente, que la había oído una sola vez, la cantó con él. Mal, a destiempo, cada quien con su letra equivocada, bajo la lluvia. Fue horrible y fue lo más bonito que Bruno había oído en su vida.

Bruno había sacado el celular para grabar. Cuando terminó, se quedó mirando el video. Abrió el chat de *Ma*. Escribió *mira esto*. Lo borró. Escribió *estoy en un concierto con la abuela*. Lo borró. Guardó el celular.

Esa noche, en el cuaderno:

*Cliente 5. Don Chava, mariachi, guitarrón. Pagó con: nunca le cantó su canción a Rosario. Se llevó un sobre verde de hotel. La canción ahora tiene final y no rima. La gente la cantó mal. Estuvo perfecta.*

Y abajo: *mandarle el video a ma*. Luego lo tachó. Luego, debajo de lo tachado, escribió: *mañana*.

#### El sobre del cajón 5

> ### Una canción no se acaba mientras alguien la siga cantando.
> *A song isn't over while someone keeps singing it.*

#### 한국어 번역 (검토용)

### 서랍 5 · 마지막 노래를 잃어버린 마리아치

먼저 기타론 소리가 들렸다. 길에서 들려오는 소리였는데, 낮고 둥글어서 누가 술통을 들고 아주 천천히 계단을 내려오는 것 같았다. 브루노가 창밖을 내다봤다. 인도에 회색 차로(멕시코 기수) 정장을 입은 할아버지가 서 있었다. 은단추는 이미 빛을 잃었고, 손에 든 모자는 챙 한쪽이 찌그러져 있었다.

할아버지는 초인종을 누르듯 문 앞에서 세 음을 더 연주했다. 그러고는 들어왔다.

"안녕하세요." 할아버지가 말했다. "살바도르 메디나라고 합니다. 다들 차바라고 불러요. 가리발디 광장에서 39년, 인수르헨테스 거리 식당들에서 11년 연주했어요. 거의 같은 건데 에어컨이 있다는 게 다르죠."

"들어오세요, 차바 씨." 레메디오스 할머니가 말했다. 어째서인지 마리아치가 연주하며 들어오는 데 전혀 놀라지 않는 눈치였다. "브루노, 좋은 의자."

"좋은 의자가 어떤 건데요?"

"못이 안 튀어나온 거."

브루노는 못이 안 튀어나온 의자를 찾아냈다. 차바 할아버지는 기타론을 무릎 사이에 끼고, 큰 개를 안듯 끌어안고 앉았다. 큰 소리를 싫어하는 코마는 숨는 대신 계산대 위로 올라가 귀를 앞으로 세우고 아주 꼿꼿하게 앉았다.

"3주 뒤에 은퇴해요." 차바 할아버지가 말했다. "3주 뒤 토요일, 여기 코요테 분수 옆 센테나리오 정원에서요. 동료들이 송별회를 열어 준대요. 마지막 무대는 나보고 닫으래요. 마지막 곡은 내가 고르래요."

"영광이네요." 할머니가 말했다.

"그렇죠." 차바 할아버지가 기타론을 가볍게 두드렸다. "문제는 내가 부르고 싶은 노래에 끝이 없다는 거예요."

할아버지는 30년 전에 아내 로사리오를 위해 그 노래를 썼다고 했다. 틀랄판에 비가 오고 동네 전체가 정전된 밤이었다고. 제목은 〈불이 나가면〉. 좋은 절이 세 개 있고, 끝부분은 한 번도 마음에 든 적이 없어서 끝내 완성하지 못했다고. 매일 밤 결혼식에서, 열다섯 살 생일 파티에서, 우는 술꾼들 앞에서 남의 노래를 연주했고, 자기 노래는 넣어 두었다고.

"해 봐도 될까요?" 할아버지는 묻고는 대답을 기다리지 않았다.

할아버지가 연주했다. 목소리는 얼굴보다 젊게 나왔다.

*동네에 불이 나가면,*
*당신은 초를 켜고 내 자리를 내어 주지.*
*정전 때문인지 추억 때문인지 몰라도,*
*어둠 속에서도 나는 당신을 알아봐.*

할아버지는 거기서 멈췄다. 마지막 화음이 가게 공기 속에, 서랍들 사이에 매달린 채 어디로 가야 할지 모르고 있었다.

"여기서 끝나요." 차바 할아버지가 말했다. "늘 여기서 끝나요. 끝부분 곡은 있어요. 문장이 없어요."

브루노는 마리아치에 대해 아무것도 몰랐다. 아빠는 차에서 록을 틀었고 엄마는 팟캐스트를 틀었다. 그래도 그 노래가 계단 중간에 멈춰 섰다는 게 느껴졌고, 그게 견딜 수 없었다.

"그럼 왜 그분이… 그때 안 끝내셨어요?" 브루노가 말을 꺼냈다가 멈췄다.

"그 사람이 살아 있을 때." 차바 할아버지가 화내지 않고 말을 이어 주었다. "6년 전에 갔어. 그게 좋은 질문이야, 얘야. 그게 내가 치를 값이야."

할아버지는 기타론을 의자에 기대 세워 두었다. 손으로 콧수염을 쓸었다.

"한 번도 불러 준 적이 없어요." 할아버지가 말했다. "단 한 번도. 30년 동안. 호세 알프레도 노래도 불러 줬고, 다른 사람들 노래는 다 불러 줬고, 생일엔 집 앞에서 마리아치 악단 전체를 데리고 불러 줬어요. 그런데 내 노래는 안 불렀어요. 부끄러워서. 다른 사람들 노래는 대단했잖아요, 라디오에 나오는 노래들이었잖아요. 내 노래는 정전된 틀랄판 아저씨 노래였고요. 좋아지면 불러 줘야지 생각했어요. 끝부분이 생기면. 그렇게 끝부분을 기다리다가 그 사람이 먼저 끝나 버렸어요."

코마가 계산대 위에 누웠다. 기타론 쪽으로 할 수 있는 만큼 몸을 쭉 뻗어, 앞발 끝이 나무에 닿을 때까지.

"고마워요, 차바 씨." 레메디오스 할머니가 말했다. "그건 기타론보다 값져요."

"그렇지도 않아요. 기타론은 할부로 샀거든요."

할머니가 웃었다. 할머니는 누군가 갈색 박스테이프로 고쳐 놓은 깨진 유리창 근처의 높은 서랍으로 갔다. 브루노를 부르지도, 사다리를 찾지도 않았다. 서랍은 꼭 할머니 손을 기다리고 있었다는 듯 손 닿는 높이에 있었다. 할머니는 이제는 없어진 호텔의 로고가 찍힌, 두꺼운 종이로 된 초록색 봉투를 꺼냈다.

"그 토요일까지 열지 마세요." 할머니가 말했다. "분수 앞에서, 마지막 절 직전에 여세요."

"운이 안 맞으면요?"

"진짜인 건 운이 잘 안 맞아요, 차바 씨. 그래도 부르세요."

---

송별회 토요일에는 비가 왔다. 당연히 비가 왔다. 브루노와 할머니는 둘이 쓰는 우산 하나와, 할머니 말로는 "기운 내라고" 산 추로스 한 봉지를 들고 센테나리오 정원에 도착했다. 나무 아래에도, 노점 차양 아래에도, 분수 둘레에도 사람들이 있었다. 회색, 검정, 흰색 정장을 입은 마리아치 열두 명이 반원으로 서 있었고, 가운데에 차바 할아버지가 기타론을 들고 있었다.

두 시간을 연주했다. 브루노가 아는 줄도 몰랐던 노래들, 삼촌들 파티에서 들리던 그런 노래들이었다. 사람들은 눈을 감고 따라 불렀다. 한 아저씨는 우산을 상대로 혼자 춤을 추었다.

할머니는 추로스를 네 개 먹고는 브루노 기운 내라고 산 거라고 했다. 브루노는 두 개를 먹고 아무 말도 하지 않았다. 입안은 설탕으로, 머릿속은 이상한 것으로 가득했다. 기분이 좋았다. 이유 없이 기분이 좋았던 게 언제였는지 기억나지 않았다. 개구리 비옷을 입은 여자아이가 기타론 할아버지를 보고 싶다고 아빠에게 안아 달라고 했고, 아빠는 차양에서 떨어지는 빗물을 다 맞으면서도 아이를 안아 올렸다.

끝에 동료들이 조용해졌다. 차바 할아버지가 재킷 안에서 초록 봉투를 꺼내 조금 서툰 손가락으로 열고, 입술만 움직이며 혼자 읽었다. 그러고는 잠시 비를 바라보았다.

"이 노래는 제 노래입니다." 할아버지가 마이크에 대고 말했다. "로사리오를 위해 썼어요. 한 번도 불러 준 적이 없어요. 오늘 그 사람이 듣고 있는지는 모르겠어요. 그래도 여러분은 듣고 계시죠."

할아버지는 세 절을 연주했다. 사람들은 조용해졌고, 우산 아저씨도 춤을 멈췄다. 그리고 노래가 늘 끝나던 곳에 이르렀을 때, 차바 할아버지는 멈추지 않았다. 마지막 화음을 아래에 깔고 버티면서, 말하는 것도 같고 노래하는 것도 같게 이렇게 말했다.

"노래는 누군가 계속 부르는 한 끝나지 않아요."

그리고 브루노가 예상하지 못한 일을 했다. 사람들에게 손짓을 한 것이다. 할아버지는 첫 절로 돌아갔다. 딱 한 번 들어 본 사람들이 그 노래를 함께 불렀다. 엉망으로, 박자도 안 맞고, 저마다 틀린 가사로, 빗속에서. 끔찍했고, 브루노가 살면서 들어 본 것 중 가장 아름다웠다.

브루노는 녹화하려고 휴대폰을 꺼내 들고 있었다. 노래가 끝나자 브루노는 영상을 바라봤다. *엄마* 채팅방을 열었다. *이거 봐*라고 썼다. 지웠다. *할머니랑 공연 보러 왔어*라고 썼다. 지웠다. 휴대폰을 집어넣었다.

그날 밤, 공책에:

*손님 5. 차바 할아버지, 마리아치, 기타론. 계산: 로사리오에게 자기 노래를 한 번도 안 불러 줌. 호텔 초록 봉투를 가져감. 이제 노래에 끝이 있고, 운은 안 맞음. 사람들이 엉망으로 따라 부름. 완벽했음.*

그리고 그 아래: *엄마한테 영상 보내기.* 그러고는 줄을 그어 지웠다. 그러고는 지운 줄 아래에 적었다. *내일.*

#### 서랍 5의 봉투

> **노래는 누군가 계속 부르는 한 끝나지 않아.**

---

### Cajón 6 · Dos hermanas y un "gracias" de veinte años

La primera hermana llegó a las once y cuarto, con lentes oscuros aunque estaba nublado y una bolsa de piel que costaba, calculó Bruno, más o menos lo mismo que su bicicleta en Guadalajara. Se llamaba Carmen. Tenía cincuenta y dos años, era arquitecta en Puebla y lo dijo así, todo junto, como quien enseña una credencial.

—Necesito decirle gracias a mi hermana —anunció—. Y cada vez que lo intento, terminamos peleando por quién paga la cuenta.

—¿Del restaurante? —preguntó Bruno.

—De la vida —dijo Carmen, y se quitó los lentes.

La segunda hermana llegó a las once y veinticinco. Bruno la vio por la ventana: una mujer más bajita, con delantal de mercado todavía puesto, una canasta con jitomates y un andar decidido de quien viene a reclamar algo. Se detuvo frente a la puerta, leyó el papel de *Se buscan frases perdidas*, respiró hondo.

Carmen también la vio.

—No. No, no, no. Es Inés —dijo, y en un movimiento sorprendente para alguien con zapatos de tacón, se metió detrás del estante de los frascos, el que estaba junto a la pared del fondo.

Doña Remedios miró a Bruno. Bruno miró a su abuela. Coma miró el estante.

La campanita sonó.

—Buenos días —dijo Inés, dejando la canasta en el suelo—. Disculpe. Me mandó la señora de las quesadillas. Dice que aquí… —Bajó la voz—. Que aquí le dan a uno la palabra que no le sale.

—Algo así —dijo la abuela—. Siéntese.

Inés se sentó en la silla buena, la que no tenía clavos. Desde detrás del estante se oyó un crujido. Inés no lo notó. Bruno sí, y tuvo que morderse la mejilla por dentro para no reírse.

—Tengo una hermana —empezó Inés—. Carmen. Arquitecta. En Puebla. Muy exitosa. Hace casas para gente que tiene tres coches.

Detrás del estante, algo que sonó mucho a un "dos coches" murmurado.

—Cuando murió mi papá, yo tenía diecinueve y ella dieciséis. Mi mamá se enfermó. Alguien tenía que quedarse con ella y con el puesto. Yo estaba en la universidad, estudiando para maestra. Me salí. Carmen siguió en la prepa, luego se fue a Puebla, luego la beca, luego todo. Y está bien. Yo quise. Nadie me obligó.

—¿Y qué frase busca? —preguntó Doña Remedios.

—Una que le diga que ya no estoy enojada. —Inés se miró las manos, que tenían las uñas cortas y una cicatriz pequeña de cuchillo—. Porque estuve enojada veinte años. Y ella nunca me dio las gracias. Ni una vez. Como si no supiera. Como si yo no hubiera dejado nada.

Detrás del estante, silencio total.

—Aquí se paga con algo verdadero —dijo la abuela.

Inés asintió. Tardó.

—Lo verdadero es que me gustaba —dijo—. Que me debiera. Me gustaba que fuera la exitosa y yo la que se sacrificó. En las comidas de Navidad, cuando alguien decía "qué bien le va a Carmen", yo sentía algo, como un piquete, y me gustaba ese piquete. Porque yo sabía lo que había costado. Ella no lo decía, y yo me quedaba con eso. Si me daba las gracias, se me acababa. Creo que por eso nunca la dejé.

Hubo un ruido de frascos. Uno se cayó y rodó por el suelo hasta los pies de Inés, que lo levantó, confundida, y luego miró hacia el estante.

Carmen salió de atrás. Tenía la cara mojada y polvo en el pantalón.

—¿Carmen?

—Yo sí sabía —dijo Carmen—. Siempre supe. Supe que te saliste de la universidad por mí, porque una vez encontré tu credencial en un cajón y le pregunté a mamá. Tenía diecisiete. Y me hice la que no sabía. Durante veinte años me hice la que no sabía. Porque si te daba las gracias, tenía que aceptar que todo lo mío también era tuyo. Y era demasiado. Era una deuda que nunca iba a poder pagar. Entonces mejor no la vi.

Las dos se quedaron mirándose con el frasco entre ellas.

Coma eligió ese momento para subir al mostrador, caminar con toda calma hasta la orilla y acostarse justo en el borde, entre las dos, como una frontera peluda.

—Bueno —dijo Doña Remedios, sin levantar la voz—. Entonces ya pagaron las dos. Bruno, el cajón doble.

—¿Hay un cajón doble?

—Junto a la caja. El que tiene dos manijas.

Bruno lo encontró. Tenía dos manijas, una de cada lado, y para abrirlo había que jalar las dos al mismo tiempo. Lo intentó solo y no pudo.

—No se abre con una persona —dijo la abuela.

Carmen e Inés se miraron. Se acercaron. Cada una tomó una manija. Jalaron. El cajón se abrió con un ruido de madera vieja, y adentro había dos sobres, uno rojo y uno café, amarrados juntos con un hilo de cáñamo.

—No los desamarren aquí —dijo la abuela—. Ni en la casa de ninguna. En un lugar neutral.

—¿Como dónde? —preguntó Inés.

—Ustedes sabrán. Ustedes son las hermanas.

---

Volvieron tres días después, juntas. Bruno las vio desde la banqueta, mientras barría: venían del mercado, compartiendo una quesadilla de flor de calabaza, discutiendo.

—Es que no es justo —decía Carmen, con la boca llena.

—Es justísimo —decía Inés.

Entraron a la tienda. Ninguna saludó primero, porque las dos lo hicieron al mismo tiempo.

—Venimos a pagar —dijo Carmen.

—Ya pagaron —dijo la abuela.

—Pagamos poco —dijo Inés—. Queremos dar algo verdadero más. Cada una. Una por la otra.

—Aquí no se cobra dos veces —dijo Doña Remedios.

—Entonces es propina —dijo Carmen.

—Tampoco se aceptan propinas.

Discutieron diez minutos con la abuela, que se mantuvo firme como un poste. Bruno se sentó en la caja a verlas, comiéndose un pedazo de quesadilla que le habían dado sin preguntar. Le contaron que habían desamarrado los sobres en la central de autobuses, en la sala de espera, porque ahí no era la casa de nadie. Que se habían reído tanto que un guardia les preguntó si estaban bien. Que Carmen había perdido su autobús de las cuatro y el de las seis, y se había quedado a dormir en casa de Inés, en el sofá, que tenía un resorte salido.

—Veinte años sin dormir ahí —dijo Carmen—. Sigue saliendo el resorte.

—Es el mismo resorte —dijo Inés, con orgullo.

Carmen se volvió hacia Bruno.

—¿Tú tienes hermanos?

—No —dijo Bruno—. Nada más papás.

—¿Y dónde están tus papás?

—En Guadalajara. Arreglando… cosas.

Lo dijo rápido, demasiado rápido, y siguió comiendo quesadilla. Carmen lo miró un segundo más de lo normal. Doña Remedios también. Ninguna de las dos dijo nada, y Bruno se los agradeció en silencio, que era la única manera en que sabía hacerlo.

Al irse, Inés ya estaba en la banqueta cuando Carmen dio la vuelta y regresó sola. Sacó de su bolsa de piel un sobre muy pequeño, del tamaño de una tarjeta de presentación, de papel de arquitecto, con dobleces perfectos. Fue a la pared, buscó con la mirada, eligió un cajón de abajo, a la izquierda, y lo metió ahí. Lo cerró con dos dedos.

Le guiñó un ojo a Bruno, que no entendió nada, y se fue.

—Abuela. Ya van dos.

—¿Dos qué?

—Dos personas que meten sobres en vez de sacarlos.

—Ah —dijo ella, como si le hubiera dicho que estaba nublado—. Pues serán tres, y luego cuatro. Así es esto.

—¿Así es qué?

Pero su abuela ya estaba cantando bajito una canción que Bruno reconoció de repente: *cuando se va la luz en la colonia*. La cantaba mal, a destiempo, con la letra equivocada.

Bruno abrió el cuaderno.

*Clientas 6. Carmen e Inés. Hermanas, cuentan como una porque así llegaron. Pagaron con: una sabía y se hizo la que no; la otra quería que le debiera. Se llevaron dos sobres amarrados. Los abrieron en la central de autobuses. Carmen perdió 2 autobuses. El resorte es el mismo.*
*Carmen dejó un sobre. Ya son dos los que dejan. Ver qué cajones son. (Abajo izquierda. Medio centro.)*

Y en la última línea, sin pensarlo mucho, escribió: *"Arreglando cosas" es lo que dice ma. Ya no sé qué significa.*

#### El sobre del cajón 6

> ### Gracias por quedarte cuando irte era más fácil.
> *Thank you for staying when leaving was easier.*

#### 한국어 번역 (검토용)

### 서랍 6 · 두 자매와 20년 묵은 "고마워"

첫째 자매는 11시 15분에 왔다. 날이 흐린데도 선글라스를 끼고, 브루노가 계산해 보기로는 과달라하라에 있는 자기 자전거와 값이 비슷할 가죽 가방을 들고 있었다. 이름은 카르멘이었다. 쉰두 살이고 푸에블라에서 건축가로 일한다고, 신분증을 내보이듯 한 번에 다 말했다.

"언니한테 고맙다고 말해야 해요." 카르멘이 선언했다. "그런데 말하려고 할 때마다 누가 계산할지를 두고 싸우게 돼요."

"식당 계산이요?" 브루노가 물었다.

"인생 계산." 카르멘이 말하고 선글라스를 벗었다.

둘째 자매는 11시 25분에 왔다. 브루노는 창문으로 그녀를 보았다. 키가 더 작고, 시장 앞치마를 아직 두른 채 토마토가 든 바구니를 들고, 뭔가 따지러 오는 사람처럼 결연하게 걷는 여자였다. 그녀는 문 앞에 멈춰 서서 *잃어버린 문장 찾아 드림* 종이를 읽고, 숨을 깊이 들이쉬었다.

카르멘도 그녀를 보았다.

"안 돼. 안 돼, 안 돼, 안 돼. 이네스 언니야." 카르멘이 말하더니, 하이힐을 신은 사람치고는 놀라운 동작으로 안쪽 벽 옆에 있는 병 선반 뒤로 숨어 버렸다.

레메디오스 할머니가 브루노를 쳐다봤다. 브루노가 할머니를 쳐다봤다. 코마는 선반을 쳐다봤다.

종이 울렸다.

"안녕하세요." 이네스가 바구니를 바닥에 내려놓으며 말했다. "실례합니다. 케사디야 파는 아주머니가 보내서 왔어요. 여기서는…" 그녀가 목소리를 낮췄다. "안 나오는 말을 찾아 준다고요."

"비슷해요." 할머니가 말했다. "앉으세요."

이네스는 좋은 의자, 못이 안 튀어나온 의자에 앉았다. 선반 뒤에서 삐걱 소리가 났다. 이네스는 알아채지 못했다. 브루노는 알아챘고, 웃음을 참으려고 볼 안쪽을 깨물어야 했다.

"동생이 하나 있어요." 이네스가 말을 꺼냈다. "카르멘이요. 건축가예요. 푸에블라에서. 아주 잘나가요. 차를 세 대씩 가진 사람들 집을 지어요."

선반 뒤에서 "두 대"라고 중얼거리는 것 같은 소리가 났다.

"아버지가 돌아가셨을 때 나는 열아홉, 동생은 열여섯이었어요. 엄마가 병이 났어요. 누군가는 엄마 곁에, 그리고 시장 가게에 남아야 했어요. 나는 대학에서 교사 공부를 하고 있었어요. 그만뒀어요. 카르멘은 고등학교를 계속 다녔고, 그다음엔 푸에블라에 갔고, 그다음엔 장학금, 그다음엔 전부요. 그래도 괜찮아요. 내가 원해서 한 거예요. 아무도 강요 안 했어요."

"그럼 어떤 문장을 찾으세요?" 레메디오스 할머니가 물었다.

"이제 화 안 났다고 말해 줄 문장이요." 이네스가 손을 내려다봤다. 손톱은 짧았고 칼에 베인 작은 흉터가 있었다. "20년 동안 화가 나 있었거든요. 그런데 동생은 한 번도 고맙다고 한 적이 없어요. 단 한 번도. 모르는 것처럼요. 내가 아무것도 포기하지 않은 것처럼요."

선반 뒤는 완전히 조용했다.

"여기선 진짜인 무언가로 값을 치러요." 할머니가 말했다.

이네스가 고개를 끄덕였다. 한참 걸렸다.

"진짜인 건, 내가 그게 좋았다는 거예요." 이네스가 말했다. "동생이 나한테 빚진 게. 동생은 잘나가는 사람이고 나는 희생한 사람인 게 좋았어요. 크리스마스 저녁 자리에서 누가 '카르멘은 참 잘됐네' 하면 뭔가 따끔한 게 느껴졌는데, 그 따끔함이 좋았어요. 그게 얼마짜리였는지 나는 알았으니까요. 동생은 그 말을 안 했고, 나는 그걸 쥐고 있었어요. 동생이 고맙다고 하면 그게 끝나 버렸겠죠. 아마 그래서 한 번도 그 말을 할 틈을 안 줬던 것 같아요."

병 부딪히는 소리가 났다. 병 하나가 떨어져 바닥을 굴러 이네스의 발치까지 왔다. 이네스는 어리둥절한 채 그걸 주워 들고는 선반 쪽을 바라봤다.

카르멘이 뒤에서 나왔다. 얼굴이 젖어 있었고 바지에 먼지가 묻어 있었다.

"카르멘?"

"나 알고 있었어." 카르멘이 말했다. "늘 알았어. 언니가 나 때문에 대학을 그만뒀다는 거. 언젠가 서랍에서 언니 학생증을 발견하고 엄마한테 물어봤거든. 열일곱 살 때였어. 그리고 모르는 척했어. 20년 동안 모르는 척했어. 언니한테 고맙다고 하면, 내 것이 전부 언니 것이기도 하다는 걸 인정해야 했으니까. 그건 너무 컸어. 절대 못 갚을 빚이었어. 그래서 차라리 안 보기로 했어."

두 사람은 병 하나를 사이에 두고 서로를 바라보았다.

코마는 바로 그 순간을 골라 계산대에 올라가서, 아주 느긋하게 가장자리까지 걸어가더니 두 사람 사이 모서리에 딱 드러누웠다. 털 달린 국경선처럼.

"자." 레메디오스 할머니가 목소리를 높이지 않고 말했다. "그럼 두 분 다 값을 치렀네요. 브루노, 쌍서랍."

"쌍서랍이 있어요?"

"계산대 옆에. 손잡이 두 개 달린 거."

브루노가 그걸 찾았다. 양쪽에 손잡이가 하나씩 달려 있어서, 열려면 두 개를 동시에 당겨야 했다. 혼자 해 봤지만 열리지 않았다.

"한 사람으로는 안 열려." 할머니가 말했다.

카르멘과 이네스가 서로를 바라봤다. 다가왔다. 각자 손잡이 하나씩을 잡았다. 당겼다. 서랍이 낡은 나무 소리를 내며 열렸고, 안에는 빨간 봉투와 갈색 봉투 두 개가 삼끈으로 함께 묶여 있었다.

"여기서 풀지 마세요." 할머니가 말했다. "두 사람 중 누구네 집에서도 말고. 중립인 곳에서요."

"예를 들면 어디요?" 이네스가 물었다.

"그건 두 분이 알겠죠. 두 분이 자매잖아요."

---

사흘 뒤 두 사람이 함께 다시 왔다. 브루노는 인도를 쓸다가 그들을 보았다. 시장에서 오는 길이었고, 호박꽃 케사디야 하나를 나눠 먹으며 말다툼을 하고 있었다.

"그건 공평하지 않아." 카르멘이 입에 음식을 가득 문 채 말했다.

"완전 공평하거든." 이네스가 말했다.

두 사람이 가게로 들어왔다. 누구도 먼저 인사하지 않았다. 둘이 동시에 했으니까.

"값을 치르러 왔어요." 카르멘이 말했다.

"이미 치렀어요." 할머니가 말했다.

"너무 조금 치렀어요." 이네스가 말했다. "진짜인 걸 더 드리고 싶어요. 한 사람씩. 서로를 위해서요."

"여기선 두 번 받지 않아요." 레메디오스 할머니가 말했다.

"그럼 팁이에요." 카르멘이 말했다.

"팁도 안 받아요."

두 사람은 할머니와 10분 동안 실랑이를 벌였고, 할머니는 전봇대처럼 꿈쩍하지 않았다. 브루노는 계산대에 앉아 그들을 구경하며, 묻지도 않고 건네준 케사디야 한 조각을 먹었다. 두 사람은 봉투를 버스 터미널 대합실에서 풀었다고 했다. 거기는 누구의 집도 아니니까. 너무 웃어서 경비원이 괜찮냐고 물어봤다고. 카르멘이 4시 버스도 6시 버스도 놓쳐서, 이네스네 집 소파에서 잤다고. 소파에는 스프링 하나가 튀어나와 있었다고.

"20년 동안 거기서 안 잤는데." 카르멘이 말했다. "스프링이 아직도 튀어나와 있어."

"같은 스프링이야." 이네스가 자랑스럽게 말했다.

카르멘이 브루노에게 돌아섰다.

"너는 형제 있니?"

"아뇨." 브루노가 말했다. "부모님만 있어요."

"부모님은 어디 계신데?"

"과달라하라요. 이것저것… 정리하는 중이에요."

브루노는 그 말을 빨리, 너무 빨리 하고는 계속 케사디야를 먹었다. 카르멘이 보통보다 1초 더 오래 브루노를 쳐다봤다. 레메디오스 할머니도 그랬다. 두 사람 다 아무 말도 하지 않았고, 브루노는 속으로 고마워했다. 그게 브루노가 아는 유일한 고마워하는 방법이었다.

돌아가는 길에, 이네스가 벌써 인도에 나가 있을 때 카르멘이 몸을 돌려 혼자 돌아왔다. 가죽 가방에서 아주 작은 봉투를 꺼냈다. 명함 크기에, 건축 도면용 종이로 만든, 접힌 선이 완벽한 봉투였다. 카르멘은 벽으로 가서 눈으로 찾다가, 왼쪽 아래 서랍 하나를 골라 거기에 봉투를 넣었다. 손가락 두 개로 서랍을 닫았다.

카르멘은 아무것도 이해하지 못한 브루노에게 윙크를 하고 떠났다.

"할머니. 이제 두 명이에요."

"두 명 뭐?"

"봉투를 꺼내 가는 대신 넣고 가는 사람이요."

"아." 할머니가 날씨가 흐리다는 말을 들은 것처럼 말했다. "그럼 세 명이 되고, 네 명이 되겠지. 원래 그래."

"뭐가 원래 그런데요?"

하지만 할머니는 벌써 작은 소리로 노래를 부르고 있었다. 브루노는 갑자기 그 노래를 알아들었다. *동네에 불이 나가면.* 할머니는 엉망으로, 박자도 안 맞고, 틀린 가사로 부르고 있었다.

브루노는 공책을 폈다.

*손님 6. 카르멘과 이네스. 자매, 같이 왔으니 한 명으로 침. 계산: 한 사람은 알면서 모르는 척했고, 한 사람은 빚진 채로 있어 주길 바랐음. 묶인 봉투 두 개를 가져감. 버스 터미널에서 엶. 카르멘은 버스 2대 놓침. 스프링은 같은 스프링.*
*카르멘이 봉투를 두고 감. 두고 가는 사람이 벌써 두 명. 어느 서랍인지 볼 것. (왼쪽 아래. 가운데 줄.)*

그리고 마지막 줄에, 별생각 없이 적었다. *"정리하는 중"은 엄마가 하는 말이다. 이제 그게 무슨 뜻인지 모르겠다.*

#### 서랍 6의 봉투

> **떠나는 게 더 쉬웠을 때 곁에 있어 줘서 고마워.**

---

### Cajón 7 · El niño del primer día

Los lunes la tienda olía a café de olla, porque Doña Remedios decía que la semana había que empezarla con algo dulce y amargo al mismo tiempo, para que no hubiera sorpresas. Bruno no tomaba café. Tomaba el olor, sentado en su caja, mientras revisaba el celular.

Tenía tres llamadas perdidas de su mamá. Las miró un rato y volteó el teléfono boca abajo sobre el mostrador.

—¿No vas a contestar? —preguntó su abuela.

—Luego. Seguro es para preguntarme si estoy comiendo verduras.

—¿Y estás comiendo verduras?

—El chile es verdura.

La campanita sonó antes de que ella pudiera discutir eso. Entró un niño. No un niño grande como Bruno: un niño de verdad, de esos que todavía tienen que estirarse para ver encima del mostrador. Traía una mochila de dinosaurios, nueva, con la etiqueta del precio colgando todavía de un cierre. Afuera, en la banqueta, una señora con delantal de mercado se asomaba por el vidrio y fingía que no se asomaba.

—Buenos días —dijo el niño, muy formal—. ¿Aquí venden frases?

—Aquí las encontramos —dijo Doña Remedios—. ¿Cómo te llamas?

—Santiago. Tengo ocho años y medio. Venimos de Oaxaca. Mi mamá vende tlayudas en el mercado de aquí a la vuelta, el de los techos verdes.

—Conozco el mercado. ¿Y qué frase perdiste, Santiago?

El niño se quedó pensando, con mucha seriedad. Coma, la gata, bajó del estante de los frascos y se acostó sobre el mostrador, justo frente a él, con la panza al aire. Santiago le rascó la panza sin pedir permiso. Coma lo dejó, sin más.

—No la perdí —dijo él—. Es que nunca la tuve. El lunes entro al curso de verano de una escuela nueva, con los que van a ser mis compañeros. Y necesito una frase para que me quieran.

Bruno, que había estado fingiendo que no escuchaba, dejó de fingir.

—¿Una frase para que te quieran? Eso no existe, chavo.

—Bruno.

—No, abuela, en serio. Yo llevo un mes aquí y nadie en esta colonia me habla, y eso que yo hablo bonito.

—Tú no hablas bonito —dijo su abuela—. Tú hablas rápido.

Santiago los miró a los dos como si estuviera en el cine.

—En Oaxaca tenía a mi amigo Rodri —explicó—. Nos conocíamos desde el kínder. Uno no tiene que decir nada cuando ya te conocen desde el kínder. Pero aquí nadie me conoce desde el kínder. Y yo no sé qué se dice el primer día.

Doña Remedios apoyó los codos en el mostrador para quedar a su altura.

—Ya sabes cómo funciona esto, ¿verdad? Aquí las frases no se regalan. Se pagan con algo verdadero.

—Traigo veinte pesos —ofreció Santiago, y sacó una moneda caliente de tanto apretarla.

—Guárdalos para un dulce. Dime algo verdadero.

El niño miró hacia la puerta, donde su mamá seguía fingiendo que no se asomaba. Bajó la voz.

—Le dije a mi mamá que estoy emocionado por la escuela nueva. Porque ella está muy cansada y trabaja mucho y se puso contenta cuando le dije. Pero no estoy emocionado. Tengo miedo de que en el recreo me quede solo en una banca. Y de que mi mamá se dé cuenta.

Nadie dijo nada. Coma ronroneó como un motor viejo.

—Gracias —dijo Doña Remedios—. Eso valió más que veinte pesos.

Fue a la pared de cajones. Esta vez no tardó: abrió uno a la altura de sus ojos, de los que tenían la manija pintada de azul, y sacó un sobre pequeño, del tamaño de una mano de niño.

—No lo abras aquí. Ábrelo el lunes, en la puerta de la escuela.

—¿Y si no funciona?

Fue Bruno el que contestó, para sorpresa de todos, incluido él mismo.

—Si no funciona, en el recreo busca al que también está solo en una banca. Siempre hay otro. Te sientas junto a él y le preguntas de qué es su torta. Nadie se resiste a hablar de su torta.

Santiago lo pensó.

—¿Tú hiciste eso?

—No —dijo Bruno—. Pero debí.

---

El viernes de la semana siguiente, la señora del delantal entró sola a la tienda. Traía una tlayuda envuelta en papel de estraza y un dibujo doblado en cuatro.

—Me dijo que se lo diera al muchacho —dijo, señalando a Bruno—. Y la tlayuda es para la señora, por no cobrarle.

El dibujo estaba hecho con crayones. Había una escuela con techo de triángulo, una banca café y dos niños sentados en ella. Uno tenía mochila de dinosaurios. El otro tenía una torta enorme, del tamaño de su cabeza. Arriba, con letras que subían y bajaban, decía:

*SE YAMA EMILIANO. TAMBIEN ES NUEVO. SU TORTA ES DE MILANESA.*

Bruno lo miró mucho rato. Luego lo pegó con cinta en la pared, junto a la caja registradora, aunque su abuela no dejaba pegar nada en esa pared.

Doña Remedios no dijo nada. Partió la tlayuda en dos y le dio la mitad más grande.

Esa noche, el celular volvió a sonar. Bruno lo vio vibrar sobre el mostrador. Escribió con un dedo: *Estoy bien. Mañana te hablo.* Y no le habló.

Abrió su cuaderno:

*Cliente 7. Santiago, 8 años y medio. Pagó con un miedo que no le había dicho a su mamá. Ya tiene un amigo con torta de milanesa. Yo le di el consejo y yo sigo sin amigos. Esto es injusto, pero está bonito.*

#### El sobre del cajón 7

> ### Ser nuevo no es estar solo: es estar empezando.
> *Being new isn't being alone. It's beginning.*

#### 한국어 번역 (검토용)

### 서랍 7 · 첫날을 앞둔 아이

월요일이면 가게에서는 냄비 커피 냄새가 났다. 레메디오스 할머니는 한 주를 달면서 동시에 쓴 걸로 시작해야 놀랄 일이 없다고 했다. 브루노는 커피를 마시지 않았다. 상자에 앉아 휴대폰을 보면서 냄새만 마셨다.

엄마에게서 부재중 전화가 세 통 와 있었다. 브루노는 한참 그걸 보다가 휴대폰을 계산대 위에 엎어 놓았다.

"안 받니?" 할머니가 물었다.
"이따가요. 채소 먹냐고 물어보려는 거겠죠."
"그래서 채소는 먹고 있니?"
"고추도 채소예요."

할머니가 따지기 전에 종이 울렸다. 아이 하나가 들어왔다. 브루노 같은 큰 애가 아니라 진짜 아이, 계산대 너머를 보려면 아직 발돋움을 해야 하는 아이였다. 공룡 그림 새 가방을 메고 있었는데, 지퍼 하나에 가격표가 아직 달랑거렸다. 밖 인도에서는 시장 앞치마를 두른 아주머니가 유리창 안을 들여다보면서 안 들여다보는 척하고 있었다.

"안녕하세요." 아이가 아주 예의 바르게 말했다. "여기서 문장 팔아요?"
"여기선 찾아 주지." 할머니가 말했다. "이름이 뭐니?"
"산티아고요. 여덟 살 반이에요. 오악사카에서 왔어요. 엄마는 저 모퉁이 돌아서 있는 시장, 초록 지붕 시장에서 틀라유다를 팔아요."
"그 시장 알지. 그래, 무슨 문장을 잃어버렸니, 산티아고?"

아이는 아주 진지하게 생각에 잠겼다. 고양이 코마가 병 선반에서 내려와 계산대 위, 아이 바로 앞에 배를 드러내고 누웠다. 산티아고는 허락도 없이 코마의 배를 긁었다. 코마는 그냥 가만히 있었다.

"잃어버린 게 아니에요." 아이가 말했다. "원래 없었어요. 월요일에 새 학교 여름 교실에 가요. 앞으로 같은 반이 될 애들이랑요. 그래서 사람들이 나를 좋아하게 되는 문장이 필요해요."

안 듣는 척하던 브루노가 그만 척을 그만두었다.
"좋아하게 되는 문장? 그런 건 없어, 꼬마야."
"브루노."
"아니, 할머니, 진짜로요. 나 여기 온 지 한 달인데 이 동네에서 나한테 말 거는 사람 아무도 없어요. 내가 말을 얼마나 예쁘게 하는데."
"너는 말을 예쁘게 하는 게 아니야." 할머니가 말했다. "빨리 하는 거지."

산티아고는 영화라도 보듯 둘을 번갈아 보았다.
"오악사카에는 친구 로드리가 있었어요." 아이가 설명했다. "유치원 때부터 알았어요. 유치원 때부터 아는 사이면 아무 말 안 해도 돼요. 그런데 여기선 아무도 나를 유치원 때부터 몰라요. 그리고 나는 첫날에 무슨 말을 하는지 몰라요."

할머니는 아이 눈높이에 맞춰 계산대에 팔꿈치를 댔다.
"여기가 어떻게 돌아가는지 알지? 여기선 문장을 공짜로 주지 않아. 진짜인 걸로 값을 치르는 거야."
"20페소 있어요." 산티아고가 너무 꽉 쥐어서 따뜻해진 동전을 꺼냈다.
"그건 사탕 사 먹게 넣어 둬. 진짜인 걸 하나 말해 줘."

아이는 아직도 안 보는 척하는 엄마가 있는 문 쪽을 보더니 목소리를 낮췄다.
"엄마한테 새 학교 가는 게 신난다고 했어요. 엄마가 너무 피곤하고 일을 많이 하는데, 내가 그렇게 말하니까 좋아했거든요. 그런데 안 신나요. 쉬는 시간에 혼자 벤치에 앉아 있게 될까 봐 무서워요. 그리고 엄마가 그걸 알게 될까 봐요."

아무도 말이 없었다. 코마가 낡은 엔진처럼 그르렁거렸다.
"고맙다." 할머니가 말했다. "20페소보다 훨씬 값진 거였어."

할머니는 서랍 벽으로 갔다. 이번에는 오래 걸리지 않았다. 눈높이의 서랍, 손잡이가 파랗게 칠해진 칸을 열고 아이 손만 한 작은 봉투를 꺼냈다.
"여기서 열지 마. 월요일에 학교 문 앞에서 열어."
"효과가 없으면요?"

대답한 건 브루노였다. 모두가 놀랐고, 브루노 자신도 놀랐다.
"효과 없으면, 쉬는 시간에 너처럼 혼자 벤치에 앉은 애를 찾아. 항상 한 명은 있어. 옆에 앉아서 샌드위치 속이 뭐냐고 물어봐. 자기 샌드위치 얘기는 아무도 못 참아."
산티아고가 생각해 보았다.
"형도 그렇게 했어요?"
"아니." 브루노가 말했다. "그랬어야 했어."

---

다음 주 금요일, 앞치마 아주머니가 혼자 가게에 들어왔다. 갈색 종이에 싼 틀라유다 하나와 네 번 접은 그림 한 장을 들고 있었다.
"이건 저 청년한테 주래요." 아주머니가 브루노를 가리켰다. "틀라유다는 돈 안 받으셨으니까 할머님 드리는 거고요."

크레용 그림이었다. 세모 지붕 학교, 갈색 벤치, 거기 앉은 아이 둘. 한 명은 공룡 가방을 메고 있었다. 다른 한 명은 머리만 한 커다란 샌드위치를 들고 있었다. 위에는 오르락내리락하는 글씨로 이렇게 적혀 있었다.
*이름은 에밀리아노. 걔도 새로 왔어. 샌드위치는 돈가스 맛.* (원문은 아이의 틀린 맞춤법)

브루노는 그림을 오래 보았다. 그러고는 할머니가 아무것도 못 붙이게 하는 금전등록기 옆 벽에 테이프로 붙였다.
할머니는 아무 말도 하지 않았다. 틀라유다를 둘로 갈라 큰 쪽을 브루노에게 주었다.

그날 밤 휴대폰이 또 울렸다. 브루노는 계산대 위에서 떨리는 휴대폰을 보았다. 손가락 하나로 썼다. *잘 지내. 내일 전화할게.* 그리고 전화하지 않았다.

공책을 펼쳤다.
*손님 7. 산티아고, 여덟 살 반. 엄마한테 말 못 한 무서움으로 계산함. 돈가스 샌드위치 친구가 생김. 조언은 내가 했는데 나는 아직 친구가 없음. 불공평한데, 예쁘다.*

#### 서랍 7의 봉투
> **새로 왔다는 건 혼자라는 게 아니야. 시작하고 있다는 거야.**

---

### Cajón 8 · La novia que quería decir "todavía no"

En agosto, el mercado de Coyoacán se llenaba de vestidos. No de los que se compran: de los que se arreglan. Había un puesto de costura entre el de las jícamas y el de las piñatas, y ahí colgaban vestidos de novia como fantasmas tranquilos, con alfileres en la cintura.

De ahí venía Lucía. Bruno lo supo porque todavía traía un alfiler prendido en la manga del suéter y una cinta métrica alrededor del cuello, como si se le hubiera olvidado quitársela al salir corriendo.

—Perdón —dijo al entrar—. No sé por qué estoy aquí. Pasé por la puerta y leí el papel y… perdón.

—No pida perdón por entrar a una tienda, mija —dijo Doña Remedios—. Siéntese. Bruno, agua.

Bruno trajo agua. También trajo, sin que nadie se lo pidiera, una galleta de nata de las que su abuela escondía en una lata de chiles. Lucía se rio un poco al verla, y eso pareció ayudar.

Tenía veintinueve años. Estudiaba una maestría en restauración de pintura, de esas que se hacen con pinceles del grosor de una pestaña. Y se casaba en seis semanas con Mateo, que tenía una panadería en Tlalpan y que, según ella, era el mejor hombre del mundo.

—No lo digo por decir —aclaró—. Es bueno. Me trae conchas de vainilla los martes porque sabe que los martes tengo laboratorio hasta tarde. Le habla bonito a mi abuela. Cuando me enfermo, se aprende el nombre de las medicinas.

—¿Entonces? —preguntó Bruno, que no entendía nada.

—Bruno.

—Es una pregunta normal, abuela.

—Es una pregunta normal —concedió Lucía—. Entonces, no sé. Hoy me estaba probando el vestido y la costurera me dijo "¡qué guapa, ya mero!" y yo sentí que me faltaba el aire. Y no por el corsé.

Coma saltó al mostrador, pisó la cinta métrica que colgaba del cuello de Lucía y se acostó encima, como para medir algo.

—Ya sabe cómo funciona —dijo Doña Remedios—. Aquí no se cobran pesos.

—Algo verdadero —dijo Lucía—. Lo leí en la puerta, abajito.

Respiró.

—Mateo me pidió matrimonio en el cumpleaños setenta de su papá. En el jardín, con mariachi, con las dos familias. Todos sacaron el celular. Y yo dije que sí porque todos estaban mirando. Lo quiero. Sí lo quiero. Pero no estaba lista. No estoy lista. Quiero terminar la maestría, quiero un año más de ser yo, sin fecha, sin salón, sin que nadie me diga "ya mero". Y me da terror que si le digo eso, piense que no lo quiero. Porque no es eso. Es lo contrario.

Doña Remedios asintió despacio.

—Eso cuesta caro decirlo en voz alta.

—Muy caro —dijo Lucía, y se secó los ojos con la cinta métrica, lo cual no sirve para nada.

La abuela caminó a la pared y abrió un cajón de los de arriba, de los que tenía que alcanzar parándose de puntitas. Bruno se acercó a ayudarla y ella lo dejó, cosa rara. El sobre era blanco, con una esquina manchada de algo que parecía café.

—Este no lo abra aquí. Ábralo cuando esté frente a él. Y no lo lea como si fuera un discurso, mija. Léalo como si fuera la verdad, que es más corto.

---

Pasaron dos semanas. Bruno ya casi se había olvidado de la novia del alfiler cuando, un martes en la tarde, entraron dos personas con una caja de cartón que olía a gloria.

Era Lucía. Y era un muchacho grande, de manos enharinadas aunque no estuviera trabajando, con la cara de alguien que sonríe con todo el cuerpo.

—Usted es la señora de la tienda —dijo él—. Yo soy Mateo. Le traje conchas. De vainilla, que son las buenas.

Bruno abrió la caja antes de que su abuela pudiera decir gracias.

—No nos vamos a casar en septiembre —dijo Lucía, y lo dijo sonriendo, que era lo raro.

—Ni en octubre —dijo Mateo—. Ni sabemos cuándo. Le dije que prefiero un sí de verdad dentro de dos años que un sí con prisa ahorita. Y que me ofendía un poquito que pensara que yo me iba a ir corriendo por eso.

—Te ofendió bastante —dijo ella.

—Bastante —aceptó él—. Ya se me pasó. Mi mamá todavía no.

—Su mamá ya había pagado el pastel —le explicó Lucía a Bruno, en confianza.

—¿Y qué hicieron con el pastel?

—Lo congelamos —dijo Mateo, muy serio—. El pastel nos espera. El pastel es paciente.

Se fueron tomados de la mano, discutiendo si un pastel de tres pisos cabe o no en un congelador de panadería. Bruno se quedó viendo la puerta.

—Abuela. Ella no le dijo que no.

—No.

—Le dijo "todavía no".

—Que es otra frase —dijo Doña Remedios—. Mucha gente confunde las dos y se pierde años.

El celular vibró en el bolsillo de Bruno. Era su mamá. Él miró la pantalla, la dejó vibrar tres veces y contestó.

—Hola. Sí. Sí, como verduras. No, todavía no sé cuándo regreso. Ajá. Luego te hablo. Bye.

Colgó en menos de un minuto. Su abuela no dijo nada, pero le pasó la concha más grande, lo cual era una forma de decir algo.

Abrió su cuaderno:

*Cliente 8. Lucía, 29. Pagó con un sí que no era sí. Ahora tiene un todavía no que sí es. El novio es buena onda. El pastel está congelado. Hoy contesté a mi mamá. 48 segundos. Cuenta.*

#### El sobre del cajón 8

> ### Decir «todavía no» también es una forma de cuidar lo que quieres.
> *Saying "not yet" is also a way to take care of what you love.*

#### 한국어 번역 (검토용)

### 서랍 8 · "아직은 아니야"라고 말하고 싶었던 신부

8월이면 코요아칸 시장은 드레스로 가득 찼다. 사는 드레스가 아니라 고치는 드레스. 히카마 가게와 피냐타 가게 사이에 수선집이 하나 있었는데, 거기 허리에 핀을 꽂은 웨딩드레스들이 얌전한 유령처럼 걸려 있었다.

루시아는 거기서 왔다. 브루노가 그걸 안 건 스웨터 소매에 아직 핀이 꽂혀 있고, 뛰쳐나오다 풀어 놓는 걸 잊은 듯 줄자가 목에 걸려 있었기 때문이었다.

"죄송해요." 들어오면서 그녀가 말했다. "내가 왜 여기 왔는지 모르겠어요. 문 앞을 지나다가 종이를 읽었는데, 그게… 죄송해요."
"가게 들어온 걸로 사과하는 거 아니에요, 아가씨." 할머니가 말했다. "앉아요. 브루노, 물."

브루노가 물을 가져왔다. 누가 시키지도 않았는데 할머니가 고추 통조림 깡통에 숨겨 둔 크림 쿠키도 하나 가져왔다. 루시아가 그걸 보고 조금 웃었고, 그게 도움이 되는 것 같았다.

그녀는 스물아홉 살이었다. 속눈썹 굵기의 붓으로 그림을 복원하는 석사 과정을 밟고 있었다. 그리고 6주 뒤에 마테오와 결혼할 예정이었다. 마테오는 틀랄판에서 빵집을 했고, 그녀 말로는 세상에서 제일 좋은 남자였다.

"그냥 하는 말 아니에요." 그녀가 분명히 했다. "좋은 사람이에요. 화요일마다 바닐라 콘차를 사다 줘요. 내가 화요일엔 실험실에서 늦게까지 있는 걸 아니까. 우리 할머니한테 말도 예쁘게 해요. 내가 아프면 약 이름을 외워요."
"그럼 뭐가 문제예요?" 아무것도 이해 못 한 브루노가 물었다.
"브루노."
"평범한 질문이잖아요, 할머니."
"평범한 질문 맞아요." 루시아가 인정했다. "그러니까, 모르겠어요. 오늘 드레스를 입어 보는데 수선집 아주머니가 '어머 예뻐라, 이제 곧이네!' 하는데, 숨이 막혔어요. 코르셋 때문이 아니라."

코마가 계산대로 뛰어올라 루시아 목에서 늘어진 줄자를 밟더니, 뭔가를 재기라도 하듯 그 위에 누웠다.

"어떻게 돌아가는지 알죠." 할머니가 말했다. "여기선 페소를 안 받아요."
"진짜인 거 하나요." 루시아가 말했다. "문에 아래쪽 작은 글씨로 써 있던데요."

그녀가 숨을 쉬었다.
"마테오는 자기 아버지 일흔 번째 생일날 청혼했어요. 정원에서, 마리아치를 불러서, 양가 식구들 다 있는 데서. 다들 휴대폰을 꺼냈어요. 그리고 나는 다들 보고 있어서 '응'이라고 했어요. 사랑해요. 정말 사랑해요. 그런데 준비가 안 돼 있었어요. 지금도 안 됐어요. 석사를 마치고 싶고, 날짜도 예식장도 없이, 누가 '이제 곧이네' 하지도 않는, 그냥 나인 1년이 더 있었으면 좋겠어요. 그런데 그 말을 하면 그 사람이 내가 자기를 사랑하지 않는다고 생각할까 봐 너무 무서워요. 그게 아니거든요. 그 반대예요."

할머니가 천천히 고개를 끄덕였다.
"그건 소리 내 말하기 비싼 거지."
"엄청 비싸요." 루시아가 말하고는 줄자로 눈물을 닦았다. 줄자로는 아무것도 안 닦인다.

할머니는 벽으로 가서 위쪽 서랍, 발끝으로 서야 닿는 칸을 열었다. 브루노가 도우러 다가갔고 할머니는 드물게도 도움을 받았다. 봉투는 하얀색이었고, 한 모서리에 커피 같은 얼룩이 있었다.
"이건 여기서 열지 마요. 그 사람 앞에 섰을 때 열어요. 그리고 연설처럼 읽지 말고, 진실처럼 읽어요. 그게 더 짧아요."

---

2주가 지났다. 브루노가 핀 꽂은 신부를 거의 잊어 갈 무렵, 어느 화요일 오후에 두 사람이 천국 냄새가 나는 종이 상자를 들고 들어왔다.

루시아였다. 그리고 덩치 큰 청년이었다. 일하는 중도 아닌데 손에 밀가루가 묻어 있었고, 온몸으로 웃는 사람의 얼굴이었다.
"가게 주인 할머님이시죠." 그가 말했다. "저는 마테오예요. 콘차 가져왔어요. 바닐라요, 그게 맛있는 거예요."

할머니가 고맙다고 말하기도 전에 브루노가 상자를 열었다.
"우리 9월에 결혼 안 해요." 루시아가 말했다. 웃으면서 말했다는 게 신기했다.
"10월에도요." 마테오가 말했다. "언제 할지도 몰라요. 지금 서두르는 '응'보다 2년 뒤의 진짜 '응'이 더 좋다고 했어요. 그리고 내가 그런 걸로 도망갈 거라고 생각한 게 좀 서운하다고 했죠."
"꽤 서운해했어요." 그녀가 말했다.
"꽤요." 그가 인정했다. "이제 괜찮아요. 우리 엄마는 아직이고요."
"어머님이 케이크 값을 벌써 내셨거든요." 루시아가 브루노에게 비밀처럼 설명했다.
"그럼 케이크는 어떻게 했어요?"
"얼렸어요." 마테오가 아주 진지하게 말했다. "케이크가 우릴 기다려요. 케이크는 참을성이 있어요."

둘은 손을 잡고, 3단 케이크가 빵집 냉동고에 들어가느냐 마느냐로 다투면서 나갔다. 브루노는 문을 계속 보고 있었다.
"할머니. 저 누나, 싫다고 한 거 아니죠."
"아니지."
"'아직은 아니야'라고 한 거죠."
"그건 다른 문장이야." 할머니가 말했다. "많은 사람이 그 둘을 헷갈려서 몇 년을 잃어버리지."

브루노 주머니에서 휴대폰이 떨렸다. 엄마였다. 그는 화면을 보고, 세 번 떨리게 놔두었다가 받았다.
"여보세요. 응. 응, 채소 먹어. 아니, 언제 돌아가는지는 아직 몰라. 응. 이따 전화할게. 안녕."
1분도 안 돼 끊었다. 할머니는 아무 말도 하지 않았지만, 제일 큰 콘차를 건넸다. 그건 무언가를 말하는 방식이었다.

공책을 펼쳤다.
*손님 8. 루시아, 29. 진짜가 아니었던 '응'으로 계산함. 이제는 진짜인 '아직은 아니야'가 있음. 남자 친구 좋은 사람. 케이크는 냉동 중. 오늘 엄마 전화 받음. 48초. 그래도 친다.*

#### 서랍 8의 봉투
> **"아직은 아니야"라고 말하는 것도 사랑하는 걸 지키는 방법이야.**

---

### Cajón 9 · El repartidor que coleccionaba buenos días

Todas las mañanas, a las ocho y diez, se oía el silbido. Primero el silbido y luego el rechinido de una bicicleta de carga con seis garrafones de agua amarrados con ligas de colores. Bruno había aprendido a reconocerlo antes de abrir los ojos, porque su cuarto daba a la calle.

—Ahí va el del agua —decía Doña Remedios cada mañana, sin mirar.

Ese jueves el del agua no pasó de largo. Estacionó la bicicleta frente a la tienda, se quitó la gorra, la volvió a poner, la volvió a quitar y entró.

—Buenos días —dijo.

—Buenos días, joven del agua —dijo Doña Remedios—. Nosotros no pedimos garrafón hoy.

—No vengo a dejar agua, señora. Vengo por lo del papel de la puerta.

Era un hombre de unos cuarenta y tantos, flaco, con los brazos de alguien que sube garrafones por escaleras desde hace veinte años. Traía una libreta pequeña en el bolsillo de la camisa, de esas de pasta dura que venden en las papelerías junto a la caja.

—¿Cómo se llama? —preguntó Bruno.

El hombre lo miró como si le hubiera hecho una pregunta en otro idioma.

—Jesús. Chuy. Jesús Ramírez.

—¿Y qué frase perdió, don Chuy?

Él sacó la libreta y la puso sobre el mostrador. Coma se acercó, la olió y se sentó a su lado como si la estuviera cuidando.

—Yo colecciono buenos días —dijo, y se puso rojo—. Ya sé que suena tonto. Empecé hace años, cuando mi esposa se fue a trabajar a Querétaro y yo me quedé solo con la ruta. Cada que alguien me da los buenos días, lo apunto. Ándele, véalo.

Bruno abrió la libreta. Eran páginas y páginas con fechas y frases cortas, en letra cuidadosa:

*3 de marzo. Señora del 4B: "buenos días, joven". 3 de marzo. Señor de la tlapalería: "¿qué pasó, mi agua?". 4 de marzo. Niña de trenzas: "¡el del agua!".*

—Son muchos —dijo Bruno.

—Son miles —dijo don Chuy—. Veinte años. Y fíjese bien. Lea bien.

Bruno leyó más despacio. Joven. Mi agua. El del agua. Agüitas. Oiga. Joven del agua. Joven del agua. Joven del agua.

—Nadie le dice su nombre —dijo Bruno, muy bajito.

—Nadie sabe mi nombre —corrigió él—. Veinte años subiendo agua a las mismas casas. Sé cómo se llaman sus perros. Sé que la señora del 4B se operó la rodilla. Sé que su abuela toma café de olla los lunes. Y nadie sabe cómo me llamo.

Doña Remedios se quedó quieta. Por primera vez desde que Bruno había llegado, parecía que alguien le había ganado una discusión sin discutir.

—Ya sabe cómo se paga aquí —dijo ella, más suave que de costumbre.

—Sí —dijo don Chuy—. Lo verdadero es esto: nunca se lo he dicho a nadie. En veinte años nadie me ha preguntado, pero yo tampoco lo he dicho. Me da vergüenza. Como si estuviera pidiendo algo que no me toca. Y le echo la culpa a la gente, pero la mitad de la culpa es mía.

La abuela fue a la pared, pasó la mano por los cajones y se detuvo en uno que tenía una calcomanía vieja de un garrafón, medio despegada. Bruno no la había visto nunca. Sacó un sobre.

—Este ábralo mañana a las ocho y diez. En la primera puerta.

Don Chuy guardó el sobre en la libreta, entre los buenos días, y se fue silbando más bajito que de costumbre.

---

A la mañana siguiente, a las ocho y diez, Bruno ya estaba despierto. Se asomó por la ventana. Vio a don Chuy tocar en la puerta del edificio de enfrente, el de la señora del 4B. Vio que abría un sobre. Vio que lo volvía a cerrar. Vio que, cuando la señora bajó por su garrafón, él se quitó la gorra y dijo algo. No alcanzó a escuchar qué. La señora se rio, le dio la mano y le dijo otra cosa.

Al día siguiente, desde la tlapalería, alguien gritó:

—¡Buenos días, don Chuy!

Y al otro, la niña de trenzas, desde la ventana de su casa:

—¡Don Chuuuuy!

El lunes, cuando sonó el silbido, Doña Remedios salió a la banqueta. Bruno nunca la había visto salir a la banqueta por nadie.

—Buenos días, Jesús —dijo—. Y le debo una disculpa. Veinte años diciéndole joven del agua. A mi edad ya debería saber que nadie se llama así.

—Buenos días, Doña Remedios —dijo él, y se puso rojo otra vez—. No me debe nada. Ya me lo pagó.

Antes de irse, don Chuy miró a Bruno, que fingía barrer.

—Buenos días, Bruno.

Bruno se quedó con la escoba en el aire.

—¿Cómo sabe mi nombre?

—Su abuela grita "Bruno" como cuarenta veces al día —dijo don Chuy—. Se oye hasta la avenida. "Bruno, el agua". "Bruno, la gata". "Bruno, contesta el teléfono".

—No es cierto —dijo Bruno.

—Sí es cierto —dijo su abuela desde adentro.

El celular sonó en ese momento, como si lo hubieran ensayado. Era su mamá. Bruno lo dejó sonar. Don Chuy no dijo nada, se acomodó la gorra y se fue silbando.

Abrió su cuaderno:

*Cliente 9. Jesús Ramírez, don Chuy. Pagó con veinte años de no decir su nombre. Ahora toda la calle se lo sabe. Mi abuela salió a la banqueta. Yo no contesté. Me sé el nombre de todos los clientes y ninguno de mis vecinos de Guadalajara. Lo voy a pensar.*

#### El sobre del cajón 9

> ### Un buen día empieza cuando alguien se acuerda de tu nombre.
> *A good day begins when someone remembers your name.*

#### 한국어 번역 (검토용)

### 서랍 9 · 아침 인사를 모으는 배달원

매일 아침 8시 10분이면 휘파람 소리가 들렸다. 먼저 휘파람, 그다음 알록달록한 고무줄로 물통 여섯 개를 묶은 짐자전거의 삐걱거리는 소리. 브루노의 방은 길가 쪽이라, 그는 눈을 뜨기도 전에 그 소리를 알아듣게 되었다.

"물 아저씨 지나가네." 할머니는 매일 아침 내다보지도 않고 말했다.

그 목요일, 물 아저씨는 그냥 지나가지 않았다. 가게 앞에 자전거를 세우고, 모자를 벗었다가, 다시 썼다가, 또 벗고는 들어왔다.
"안녕하세요."
"안녕하세요, 물 청년." 할머니가 말했다. "오늘은 물 주문 안 했는데."
"물 배달하러 온 거 아니에요, 할머님. 문에 붙은 종이 보고 왔어요."

마흔 몇쯤 된 마른 남자였다. 20년 동안 계단으로 물통을 날라 온 사람의 팔이었다. 셔츠 주머니에 문구점 계산대 옆에서 파는 딱딱한 표지의 작은 수첩이 꽂혀 있었다.
"이름이 뭐예요?" 브루노가 물었다.
남자는 다른 나라 말로 질문이라도 받은 것처럼 브루노를 보았다.
"헤수스. 추이. 헤수스 라미레스."
"무슨 문장을 잃어버렸어요, 추이 아저씨?"

그는 수첩을 꺼내 계산대 위에 놓았다. 코마가 다가와 냄새를 맡더니 지키기라도 하듯 그 옆에 앉았다.
"나는 아침 인사를 모아요." 그가 말하고는 얼굴이 빨개졌다. "바보 같은 소리인 거 알아요. 몇 년 전에 시작했어요. 아내가 케레타로로 일하러 가고 나 혼자 배달 길에 남았을 때. 누가 아침 인사를 해 주면 적어 둬요. 자, 봐요."

브루노가 수첩을 펼쳤다. 몇 장이고 날짜와 짧은 말이 정성 들인 글씨로 적혀 있었다.
*3월 3일. 4B호 아주머니: "좋은 아침, 청년." 3월 3일. 철물점 아저씨: "어이, 물!" 3월 4일. 땋은 머리 여자아이: "물 아저씨다!"*
"많네요." 브루노가 말했다.
"수천 개예요." 추이 아저씨가 말했다. "20년이니까. 그리고 잘 봐요. 잘 읽어 봐요."

브루노는 더 천천히 읽었다. 청년. 물. 물 아저씨. 물 양반. 저기요. 물 청년. 물 청년. 물 청년.
"아무도 이름을 안 불러요." 브루노가 아주 작게 말했다.
"아무도 내 이름을 몰라요." 그가 고쳐 말했다. "20년을 같은 집들에 물을 날랐어요. 그 집 개 이름도 알아요. 4B호 아주머니가 무릎 수술한 것도 알아요. 할머님이 월요일마다 냄비 커피 드시는 것도 알아요. 그런데 아무도 내 이름을 몰라요."

할머니가 가만히 있었다. 브루노가 온 뒤 처음으로, 누군가 말다툼도 없이 할머니를 이긴 것 같았다.
"여기서 어떻게 값을 치르는지 알죠." 할머니가 평소보다 부드럽게 말했다.
"네." 추이 아저씨가 말했다. "진짜는 이거예요. 나는 누구한테도 이름을 말한 적이 없어요. 20년 동안 아무도 안 물었지만, 나도 말 안 했어요. 부끄러워서요. 내 몫이 아닌 걸 달라고 하는 것 같아서. 그래서 사람들 탓을 하는데, 반은 내 탓이에요."

할머니는 벽으로 가서 서랍들을 쓰다듬다가, 반쯤 떨어진 낡은 물통 스티커가 붙은 칸에서 멈췄다. 브루노는 한 번도 못 본 서랍이었다. 할머니가 봉투를 꺼냈다.
"이건 내일 8시 10분에 열어요. 첫 번째 문 앞에서."
추이 아저씨는 봉투를 수첩 속 아침 인사들 사이에 끼우고, 평소보다 작게 휘파람을 불며 나갔다.

---

다음 날 아침 8시 10분, 브루노는 이미 깨어 있었다. 창밖을 내다보았다. 추이 아저씨가 맞은편 건물, 4B호 아주머니네 문을 두드리는 게 보였다. 봉투를 여는 게 보였다. 다시 닫는 게 보였다. 아주머니가 물통을 받으러 내려오자 그가 모자를 벗고 무언가 말하는 게 보였다. 무슨 말인지는 들리지 않았다. 아주머니가 웃으며 악수를 하고, 다른 말을 했다.

그다음 날, 철물점에서 누군가 외쳤다.
"좋은 아침, 추이 아저씨!"
또 그다음 날, 땋은 머리 아이가 집 창문에서 외쳤다.
"추이 아저씨이이!"

월요일, 휘파람이 울리자 할머니가 인도로 나갔다. 브루노는 할머니가 누구 때문에 인도로 나가는 걸 본 적이 없었다.
"좋은 아침이에요, 헤수스." 할머니가 말했다. "그리고 사과할게요. 20년 동안 물 청년이라고 불렀네요. 이 나이면 그런 이름 가진 사람은 없다는 걸 알았어야 했는데."
"좋은 아침이에요, 레메디오스 할머님." 그가 말하고는 또 얼굴이 빨개졌다. "갚으실 거 없어요. 벌써 갚으셨어요."

떠나기 전에 추이 아저씨가 비질하는 척하던 브루노를 보았다.
"좋은 아침, 브루노."
브루노가 빗자루를 든 채 멈췄다.
"내 이름 어떻게 알아요?"
"할머님이 하루에 마흔 번은 '브루노' 하고 부르시잖아." 추이 아저씨가 말했다. "큰길까지 들려. '브루노, 물.' '브루노, 고양이.' '브루노, 전화 받아.'"
"아니거든요." 브루노가 말했다.
"맞거든." 안에서 할머니가 말했다.

그 순간, 연습이라도 한 것처럼 휴대폰이 울렸다. 엄마였다. 브루노는 울리게 놔두었다. 추이 아저씨는 아무 말 없이 모자를 고쳐 쓰고 휘파람을 불며 떠났다.

공책을 펼쳤다.
*손님 9. 헤수스 라미레스, 추이 아저씨. 20년 동안 이름을 말하지 않은 걸로 계산함. 이제 온 동네가 이름을 앎. 할머니가 인도로 나감. 나는 전화 안 받음. 손님들 이름은 다 아는데 과달라하라 이웃들 이름은 하나도 모름. 생각해 봐야겠다.*

#### 서랍 9의 봉투
> **좋은 하루는 누군가 내 이름을 기억해 줄 때 시작돼.**

---

### Cajón 10 · La mujer que se escribió a sí misma

Llovía de lado, como llueve en Coyoacán a finales de agosto, cuando el agua no cae sino que se mete. Marisol entró sacudiéndose un impermeable azul de hospital y abrazando contra el pecho un sobre de papel manila, como si el sobre fuera lo único que no podía mojarse.

—Usted es la de las frases —dijo. No era pregunta.

—Y usted viene de la guardia de noche —dijo Doña Remedios—. Se le nota en los ojos. Siéntese. Bruno, café.

—Yo no hago café, abuela.

—Hoy sí.

Bruno hizo café. Le quedó tan cargado que la cuchara casi se quedaba parada. Marisol se lo tomó entero y dijo que era el mejor café que había probado en un año, lo cual a Bruno le pareció una mentira muy amable.

Tenía cincuenta y cinco años y era enfermera en el turno de noche del hospital de la avenida. Tenía dos hijos ya grandes, una madre de noventa a la que bañaba los domingos y un perro viejo que solo la obedecía a ella. Estaba mudándose a un departamento más chico, y al vaciar un clóset había encontrado el sobre.

—Me lo escribí yo —dijo—. A los quince. Era una tarea de la secundaria: escríbete una carta para dentro de cuarenta años. La maestra nos hizo cerrarlas con cera de vela. Yo ni me acordaba.

Sacó la carta. Era una hoja de cuaderno con renglones, escrita con pluma de gel morada y una letra redonda llena de corazoncitos sobre las íes.

Coma subió al mostrador y se acostó encima del sobre vacío, como si quisiera empollarlo.

—¿La puedo leer? —preguntó Bruno, y por una vez su abuela no lo regañó, porque Marisol ya le estaba pasando la hoja.

Bruno leyó en voz alta:

*Querida Marisol de 55 años: ¿Ya eres pintora? ¿Ya fuiste a ver el mar de Oaxaca? ¿Ya pintaste el mar? Yo creo que sí, porque yo no me voy a rendir. Si te rendiste, no te creo. Te quiere, Marisol de 15. PD: No te cases con Rogelio.*

—¿Quién es Rogelio? —preguntó Bruno.

—Nadie. Un muchacho de tercero que tocaba la guitarra muy mal. No me casé con él. Eso sí lo cumplí.

Doña Remedios sonrió. Marisol no.

—Lo demás no —dijo—. No soy pintora. No he pintado desde los veinticuatro. Fui al mar una vez, con mis hijos, y me pasé la tarde cuidando que no se ahogaran. Y quiero contestarle. A ella. No sé por qué, pero quiero contestarle y no sé qué decirle que no sea una disculpa.

—Ya sabe cómo se paga aquí.

—Algo verdadero. —Marisol miró la carta mucho rato—. Durante treinta años le he echado la culpa a todo. A los turnos, a los niños, a mi mamá, al dinero, a que no hay tiempo. Y todo eso es cierto. Pero lo verdadero es que nadie me prohibió pintar. Nadie. Tuve domingos. Tuve tardes. Lo dejé porque me daba miedo descubrir que ya no sabía. Era más fácil decir que no tenía tiempo que intentarlo y que me saliera feo.

—Gracias —dijo Doña Remedios—. Ese es un pago completo.

Fue a la pared. Tardó un poco más que otras veces. Pasó junto al cajón sin número, el que estaba detrás de la caja registradora y no tenía manija, sino un agujerito para meter el dedo. Bruno vio que su abuela ni siquiera lo miraba. Abrió otro, uno de los de en medio, y sacó un sobre que olía, muy levemente, a trementina.

—Este ábralo en su casa nueva. Con una hoja en blanco enfrente.

---

Tres semanas después llegó a la tienda un paquete plano, envuelto en papel de estraza, con el nombre de Doña Remedios escrito en letra redonda. Sin corazoncitos sobre las íes, pero casi.

Adentro había dos cosas.

La primera era una acuarela pequeña. Era la puerta de la tienda, con el papel de *Se buscan frases perdidas* pegado en el vidrio, y una gata negra en la ventana. Los colores se habían corrido un poco en la parte de abajo, donde Marisol había pintado la lluvia. Se notaba que la mano estaba oxidada. Se notaba también que no le había importado.

La segunda era una copia de una carta, escrita con pluma de gel morada:

*Querida Marisol de 15 años: No soy pintora. No fui a pintar el mar. Me casé con alguien que no era Rogelio, me divorcié, tuve dos hijos que nadan muy bien. Te debo una disculpa y no te la voy a dar, porque tú no me la pedirías. Te voy a dar otra cosa. Hoy compré acuarelas. Son baratas. Pinté una puerta. Me salió chueca. La próxima va a ser el mar. Te quiere, Marisol de 55. PD: Gracias por lo de Rogelio.*

Bruno colgó la acuarela junto al dibujo de Santiago. La pared de la caja registradora, donde no se podía pegar nada, ya tenía tres cosas.

—Abuela —dijo esa noche, mientras cerraban—. ¿Qué hay en ese cajón?

—¿Cuál?

—El que no tiene número. El de atrás de la caja. Hoy pasaste junto a él y ni lo viste. Como cuando uno pasa junto a un perro bravo.

Doña Remedios cerró la cortina metálica con más fuerza de la necesaria.

—Ese no se abre.

—¿Por qué?

—Porque no.

En el celular de Bruno había un mensaje de voz de su mamá. Duraba dos minutos con catorce segundos. Él lo vio, puso el dedo sobre el botón de reproducir y no lo apretó.

Abrió su cuaderno:

*Cliente 10. Marisol, 55, enfermera. Pagó con treinta años de echarle la culpa al tiempo. Ya pinta otra vez, chueco. La abuela tiene un cajón que no se abre "porque no". Mi mamá me dejó un audio de 2:14. Tampoco lo abro. Creo que somos parientes.*

#### El sobre del cajón 10

> ### Me debía una carta, y hoy por fin me la escribo.
> *I owed myself a letter, and today I finally write it.*

#### 한국어 번역 (검토용)

### 서랍 10 · 자기 자신에게 편지를 쓴 여자

비가 옆으로 내렸다. 8월 말의 코요아칸에서처럼, 물이 떨어지는 게 아니라 스며드는 비였다. 마리솔은 병원용 파란 우비를 털며 들어왔다. 가슴에 마닐라지 봉투를 꼭 안고 있었는데, 그 봉투만은 젖으면 안 된다는 듯했다.

"문장 파는 분이시죠." 그녀가 말했다. 질문이 아니었다.
"그리고 당신은 야간 근무 끝나고 오는 길이고." 할머니가 말했다. "눈에 다 보여요. 앉아요. 브루노, 커피."
"나 커피 안 타요, 할머니."
"오늘은 타."

브루노가 커피를 탔다. 숟가락이 서 있을 만큼 진했다. 마리솔은 그걸 다 마시고, 1년 동안 마신 커피 중 제일 맛있다고 했다. 브루노는 그게 아주 친절한 거짓말이라고 생각했다.

그녀는 쉰다섯 살이었고, 큰길가 병원의 야간 간호사였다. 다 큰 자식 둘, 일요일마다 목욕시켜 드리는 아흔 살 어머니, 그녀 말만 듣는 늙은 개가 있었다. 더 작은 아파트로 이사하는 중이었는데, 옷장을 비우다가 그 봉투를 찾았다.
"내가 나한테 쓴 거예요." 그녀가 말했다. "열다섯 살 때. 중학교 숙제였어요. 40년 뒤의 나에게 편지 쓰기. 선생님이 촛농으로 봉하게 했어요. 나는 기억도 못 하고 있었어요."

그녀가 편지를 꺼냈다. 줄 공책 한 장에, 보라색 젤펜으로, i 위의 점마다 작은 하트를 그린 동글동글한 글씨였다.
코마가 계산대에 올라와 빈 봉투 위에 누웠다. 알이라도 품으려는 것 같았다.

"읽어 봐도 돼요?" 브루노가 물었다. 이번만은 할머니도 혼내지 않았다. 마리솔이 벌써 종이를 건네고 있었으니까.
브루노가 소리 내 읽었다.
*사랑하는 쉰다섯 살 마리솔에게. 이제 화가가 됐어? 오악사카 바다 보러 갔어? 바다 그렸어? 난 그랬을 거라고 생각해. 난 포기 안 할 거니까. 포기했다면 안 믿어. 사랑해, 열다섯 살 마리솔이. 추신: 로헬리오랑은 결혼하지 마.*

"로헬리오가 누구예요?" 브루노가 물었다.
"아무도 아니야. 기타를 엄청 못 치던 3학년 남자애. 걔랑은 결혼 안 했어. 그건 지켰지."
할머니가 웃었다. 마리솔은 웃지 않았다.
"나머지는 못 지켰어요. 화가 아니에요. 스물네 살 이후로 그림을 안 그렸어요. 바다는 한 번 갔어요, 애들이랑. 오후 내내 애들 물에 빠질까 지켜보느라 다 갔고요. 그래서 답장을 하고 싶어요. 그 애한테. 왜인지는 모르겠는데 답장하고 싶어요. 그런데 사과 말고는 할 말이 없어요."

"여기서 어떻게 값을 치르는지 알죠."
"진짜인 거 하나." 마리솔은 편지를 한참 보았다. "30년 동안 모든 걸 탓했어요. 교대 근무, 애들, 엄마, 돈, 시간이 없다는 거. 다 사실이에요. 그런데 진짜는, 아무도 나한테 그림 그리지 말라고 한 적 없다는 거예요. 아무도요. 일요일도 있었고 저녁도 있었어요. 그만둔 건 이제 못 그린다는 걸 알게 될까 봐 무서워서였어요. 시간이 없다고 말하는 게, 해 보고 못나게 나오는 것보다 쉬웠어요."
"고마워요." 할머니가 말했다. "그건 값을 다 치른 거예요."

할머니가 벽으로 갔다. 다른 때보다 조금 오래 걸렸다. 번호 없는 서랍 옆을 지나갔다. 금전등록기 뒤에 있고, 손잡이 대신 손가락 넣는 작은 구멍만 있는 그 서랍. 브루노는 할머니가 그 서랍을 쳐다보지도 않는 걸 보았다. 할머니는 가운데 줄 서랍 하나를 열고, 아주 희미하게 테레빈유 냄새가 나는 봉투를 꺼냈다.
"이건 새집에서 열어요. 앞에 흰 종이 한 장 놓고."

---

3주 뒤 가게로 납작한 소포가 왔다. 갈색 종이에 싸여 있었고, 레메디오스 할머니 이름이 동글동글한 글씨로 적혀 있었다. i 위에 하트는 없었지만 거의 그럴 뻔했다.

안에는 두 가지가 있었다.
첫째는 작은 수채화였다. 가게 문, 유리에 붙은 *잃어버린 문장 찾아 드림* 종이, 창문에 앉은 검은 고양이. 마리솔이 비를 그린 아래쪽은 물감이 조금 번져 있었다. 손이 녹슬었다는 게 보였다. 그런데 그게 상관없었다는 것도 보였다.

둘째는 보라색 젤펜으로 쓴 편지 사본이었다.
*사랑하는 열다섯 살 마리솔에게. 나는 화가가 아니야. 바다를 그리러 가지도 못했어. 로헬리오가 아닌 사람이랑 결혼했고, 이혼했고, 수영을 아주 잘하는 아이 둘을 낳았어. 너한테 사과할 게 있는데 안 할 거야. 너는 사과를 바라지 않을 테니까. 대신 다른 걸 줄게. 오늘 수채 물감을 샀어. 싼 거야. 문을 하나 그렸어. 삐뚤게 나왔어. 다음엔 바다야. 사랑해, 쉰다섯 살 마리솔이. 추신: 로헬리오 일은 고마워.*

브루노는 수채화를 산티아고 그림 옆에 걸었다. 아무것도 못 붙이게 하던 금전등록기 옆 벽에 이제 세 가지가 붙어 있었다.

"할머니." 그날 밤 가게 문을 닫으며 브루노가 말했다. "저 서랍엔 뭐가 있어요?"
"어느 거?"
"번호 없는 거요. 계산대 뒤에 있는 거. 오늘 그 옆을 지나가면서 쳐다보지도 않았잖아요. 사나운 개 옆을 지나갈 때처럼."
할머니가 필요 이상으로 세게 셔터를 내렸다.
"그건 안 열어."
"왜요?"
"그냥."

브루노 휴대폰에 엄마의 음성 메시지가 와 있었다. 2분 14초짜리였다. 그는 그걸 보고, 재생 버튼에 손가락을 댔다가, 누르지 않았다.

공책을 펼쳤다.
*손님 10. 마리솔, 55, 간호사. 30년 동안 시간 탓한 걸로 계산함. 다시 그림 그림, 삐뚤게. 할머니한테는 '그냥' 안 여는 서랍이 있음. 엄마가 2분 14초짜리 음성을 남김. 나도 안 엶. 우리 가족 맞나 봄.*

#### 서랍 10의 봉투
> **나한테 편지 한 통을 빚지고 있었어. 오늘 드디어 써.**

---

### Cajón 11 · Bruno compra una frase

La tormenta empezó a las siete y a las ocho ya se había ido la luz en toda la calle. Doña Remedios prendió tres veladoras sobre el mostrador y dijo que así se veía la tienda como debía verse, y que la luz eléctrica era un invento sobrevalorado. Luego se puso a cantar bajito, mal, *cuando se va la luz en la colonia*.

Bruno estaba sentado en su caja, con el celular en la mano. La pantalla era lo único azul en todo el cuarto.

Sonó. *Ma*.

Esta vez contestó en el primer timbre, sin pensarlo, y se arrepintió en el segundo.

—Hola. Sí. Aquí estoy. Sí, se fue la luz. No, no pasa nada. Mamá… Mamá, ¿papá está ahí? Ah. No, nada. No, en serio, nada. Luego te hablo. Bye.

Colgó. Treinta y un segundos. Dejó el celular boca abajo y se quedó mirando la llama de una veladora como si le debiera dinero.

Su abuela no dijo nada. Siguió acomodando sobres en una caja de zapatos, uno por uno, muy despacio, como si tuviera toda la noche. Que la tenía.

Después de un rato largo, Bruno se levantó. Caminó hasta la puerta, la abrió para que sonara la campanita, la cerró y se paró del otro lado del mostrador, donde se paraban los clientes.

Su abuela levantó la vista.

—Buenas noches —dijo Bruno, y le salió la voz más chiquita de lo que quería—. ¿Aquí venden frases?

Doña Remedios dejó los sobres. Se quitó los lentes. Se los volvió a poner.

—Aquí las encontramos, joven. ¿Cómo se llama?

—Ya sabes cómo me llamo.

—Aquí todos dicen su nombre.

Bruno suspiró.

—Bruno Ortega Salas. Catorce años. Vengo de Guadalajara. Mis papás me mandaron aquí el verano porque tenían "cosas que arreglar".

Coma, que había estado dormida en el estante de los frascos, bajó de un salto, cruzó el mostrador entre las veladoras con un cuidado que nunca tenía y se acostó justo enfrente de él, con la cabeza sobre su mano.

—¿Y qué frase perdió, joven?

—No sé —dijo Bruno—. Una para mi mamá. Cada vez que me llama, le cuelgo. No porque esté enojado. Bueno, sí estoy enojado. Pero no por eso. Le cuelgo porque si me quedo, voy a preguntar, y no quiero que me conteste.

—Ya sabe cómo se paga aquí.

—Ya sé. —Bruno se quedó viendo a la gata—. Las "cosas que arreglar" son que se están separando. Ya lo sé. No me lo han dicho, pero lo sé. Los oí en abril. Estaban en la cocina y yo en la escalera. Se peleaban por los fines de semana. Por quién se quedaba conmigo cuáles días. Mi papá dijo "así no se puede" y mi mamá dijo "por lo menos piensa en Bruno". Y desde ahí pienso…

Se le cerró la garganta. La veladora del medio chisporroteó.

—Pienso que si yo no estuviera, no tendrían por qué pelear. Que se pelean por mí. Que es mi culpa. Y me da miedo que si le pregunto a mi mamá, me diga que sí.

Hubo un silencio largo, del tamaño de toda la calle sin luz.

—Gracias, Bruno —dijo su abuela, muy bajito—. Eso es lo más caro que me han pagado en esta tienda.

No fue a la pared de cajones. Se quedó ahí, del otro lado del mostrador, y le puso la mano en la cabeza, como cuando él tenía cuatro años y le daba miedo el ruido del camión de la basura.

—Antes de darte el sobre te voy a decir algo, y no es una frase de la tienda. Es de tu abuela. Cuando los grandes se separan, los niños casi siempre piensan que fue su culpa. Casi todos. Es tan común que debería venir escrito en el acta de nacimiento. Y casi nunca es cierto. Las peleas por los fines de semana no son porque sobres. Son porque los dos quieren más fines de semana contigo de los que hay en el calendario. ¿Entiendes la diferencia?

Bruno no contestó. Se limpió la nariz con la manga, lo cual en otro momento le habría ganado un regaño.

—Y si un día esto te pesa tanto que no te deja dormir, no te lo cargas solo. Me lo dices a mí, o a tu mamá, o a quien sea que te escuche. Eso no es de la tienda tampoco. Eso es de la casa.

Entonces sí fue a la pared. Abrió un cajón de abajo, de los que Bruno había barrido mil veces sin fijarse, y sacó un sobre gris, delgado.

—Este no lo abras aquí. Ábrelo en la puerta.

—Mi mamá está en Guadalajara. No hay puerta.

Doña Remedios señaló el celular boca abajo sobre el mostrador.

—Esa es la puerta.

---

Bruno se metió a la bodega, donde se guardaban las cajas de sobres vacíos y la escoba. Se sentó en el piso. Abrió el sobre con la luz del celular. Lo leyó una vez. Lo leyó dos veces. Luego marcó.

Su mamá contestó antes de que terminara el primer timbre, como si hubiera estado con el teléfono en la mano.

—¿Bruno? ¿Qué pasó? ¿Estás bien?

—Mamá. No me cuelgues. Bueno, yo soy el que cuelga. No te cuelgo. Escúchame.

Y le dijo todo. Lo de la escalera en abril. Lo de los fines de semana. Lo de "por lo menos piensa en Bruno". Y al final, con la voz rota y leyendo del papel gris porque si no lo leía no le iba a salir, le dijo la frase del sobre.

Del otro lado hubo un ruido que Bruno no había oído nunca. Tardó en entender que su mamá estaba llorando.

—Ay, mi amor. No. No, no, no. Nunca fue por ti. Nunca. Fue por nosotros. Lo que se rompió entre tu papá y yo no se rompió por ti, ni se va a romper contigo. Tú no eres el problema. Tú eres lo que los dos queremos cuidar. ¿Me oyes? Por eso te dejé ese mensaje la semana pasada, el que no abriste: era para avisarte que tu papá y yo íbamos a hablar esta semana. Y aquí está.

Luego se oyó otra voz, más grave, como si alguien hubiera agarrado el teléfono.

—¿Bruno? Soy papá. Estoy aquí con tu mamá. Vine a… bueno, vine a hablar. Te escuchamos los dos. Perdónanos por no decirte. Creímos que te cuidábamos.

—¿Están juntos?

—Estamos juntos esta noche —dijo su papá, despacio—. No te voy a mentir, campeón: no vamos a volver a estar juntos como antes. Pero vamos a estar juntos para ti. Los dos. El domingo vamos a ir a la Ciudad de México y te lo explicamos bien, en persona, sin escaleras. ¿Va?

—Va —dijo Bruno.

Hablaron cuarenta y siete minutos. La luz regresó a la mitad de la llamada y Bruno ni se dio cuenta.

Cuando salió de la bodega, su abuela seguía en el mostrador, acomodando los mismos sobres en la misma caja de zapatos, que para entonces ya estaban perfectamente acomodados desde hacía rato. Coma dormía junto a las veladoras apagadas.

—¿Y? —preguntó ella, sin voltear.

—El domingo vienen los dos.

—Entonces el domingo hago mole.

—Abuela.

—¿Qué?

—Gracias.

—No me des las gracias a mí, mijo. Yo no escribí el sobre.

Bruno se quedó pensando en eso más tiempo del que esperaba. Luego abrió su cuaderno, buscó la siguiente página en blanco y escribió con letra clara, sin enojo:

*Cliente 11. Yo. Bruno Ortega Salas, 14. Pagué con lo que más miedo me daba decir. Mi mamá lloró. Mi papá estaba ahí. Yo también lloré, pero eso no se anota. Hablamos 47 minutos. Esto sí tiene sentido.*

#### El sobre del cajón 11

> ### Lo que se rompe entre ellos no se rompió por ti.
> *What breaks between them didn't break because of you.*

#### 한국어 번역 (검토용)

### 서랍 11 · 브루노, 문장을 사다

폭풍은 일곱 시에 시작됐고, 여덟 시에는 온 동네가 정전이었다. 할머니는 계산대 위에 초 세 개를 켜고, 가게는 원래 이렇게 보여야 하고 전깃불은 과대평가된 발명품이라고 했다. 그러고는 작은 소리로, 음정도 틀리게, *동네에 불이 나가면*을 흥얼거렸다.

브루노는 상자에 앉아 휴대폰을 들고 있었다. 방 안에서 파란 건 화면뿐이었다.
울렸다. *엄마*.
이번에는 생각도 없이 첫 번째 벨에 받았고, 두 번째 벨쯤에 후회했다.
"여보세요. 응. 여기 있어. 응, 정전됐어. 아니, 괜찮아. 엄마… 엄마, 아빠 거기 있어? 아. 아니, 아무것도 아냐. 아니, 진짜 아무것도. 이따 전화할게. 안녕."
끊었다. 31초. 휴대폰을 엎어 놓고, 돈이라도 빌려 간 것처럼 촛불을 노려보았다.

할머니는 아무 말도 하지 않았다. 신발 상자에 봉투를 하나씩, 아주 천천히 정리하고 있었다. 밤새 시간이 있다는 듯이. 실제로 있었다.

한참 뒤 브루노가 일어났다. 문으로 가서 종이 울리게 열었다 닫고, 계산대 건너편, 손님들이 서는 자리에 섰다.
할머니가 고개를 들었다.
"안녕하세요." 브루노가 말했다. 목소리가 생각보다 작게 나왔다. "여기서 문장 팔아요?"
할머니가 봉투를 내려놓았다. 안경을 벗었다. 다시 썼다.
"여기선 찾아 주지, 젊은이. 이름이 뭐예요?"
"내 이름 알잖아요."
"여기선 다들 자기 이름을 말해."
브루노가 한숨을 쉬었다.
"브루노 오르테가 살라스. 열네 살. 과달라하라에서 왔어요. 부모님이 '정리할 일'이 있다고 여름 동안 여기 보냈어요."

병 선반에서 자던 코마가 뛰어내리더니, 평소에는 없던 조심성으로 촛불 사이를 지나 계산대를 건너와서는 브루노 바로 앞에 누웠다. 머리를 그의 손 위에 얹고.

"무슨 문장을 잃어버렸어요, 젊은이?"
"모르겠어요." 브루노가 말했다. "엄마한테 할 말이요. 엄마가 전화할 때마다 끊어요. 화나서가 아니라. 아니, 화는 나요. 근데 그것 때문이 아니라. 계속 통화하면 물어보게 될 거고, 대답을 듣고 싶지 않아서 끊는 거예요."
"여기서 어떻게 값을 치르는지 알지."
"알아요." 브루노는 고양이를 보았다. "'정리할 일'이라는 건 두 사람이 헤어진다는 거예요. 알아요. 말은 안 했지만 알아요. 4월에 들었어요. 두 사람은 부엌에 있었고 나는 계단에 있었어요. 주말 문제로 싸웠어요. 누가 어느 날 나랑 있느냐로. 아빠가 '이래선 안 돼'라고 했고, 엄마가 '최소한 브루노 생각은 해'라고 했어요. 그때부터 생각해요…"
목이 막혔다. 가운데 초가 탁 튀었다.
"내가 없으면 싸울 일도 없을 거라고. 나 때문에 싸우는 거라고. 내 탓이라고. 그리고 엄마한테 물어봤는데 그렇다고 할까 봐 무서워요."

불 꺼진 거리만큼 긴 침묵이 흘렀다.
"고맙다, 브루노." 할머니가 아주 작게 말했다. "이 가게에서 받은 값 중에 제일 비싼 거야."

할머니는 서랍 벽으로 가지 않았다. 계산대 건너편에 그대로 서서, 브루노가 네 살 때 쓰레기차 소리를 무서워하던 때처럼 그의 머리에 손을 얹었다.
"봉투를 주기 전에 하나 말해 줄게. 이건 가게 문장이 아니야. 할머니 말이야. 어른들이 헤어지면 아이들은 거의 다 자기 탓이라고 생각해. 거의 다. 너무 흔해서 출생 증명서에 적혀 나와야 할 정도야. 그리고 그게 사실인 경우는 거의 없어. 주말 가지고 싸우는 건 네가 남아돌아서가 아니야. 둘 다 달력에 있는 것보다 더 많은 주말을 너랑 보내고 싶어서야. 그 차이 알겠니?"
브루노는 대답하지 않았다. 소매로 코를 닦았다. 다른 때 같으면 혼났을 일이었다.
"그리고 언젠가 이게 너무 무거워서 잠도 못 자게 되면, 혼자 짊어지지 마. 나한테 말하든지, 엄마한테 말하든지, 들어 주는 누구한테든 말해. 이것도 가게 말이 아니야. 집안 말이야."

그제야 할머니가 벽으로 갔다. 브루노가 천 번은 쓸면서도 눈여겨보지 않았던 아래 칸 서랍을 열고, 얇은 회색 봉투를 꺼냈다.
"여기서 열지 마. 문 앞에서 열어."
"엄마는 과달라하라에 있어요. 문이 없어요."
할머니가 계산대 위에 엎어진 휴대폰을 가리켰다.
"저게 문이야."

---

브루노는 빈 봉투 상자와 빗자루를 두는 창고에 들어가 바닥에 앉았다. 휴대폰 불빛으로 봉투를 열었다. 한 번 읽었다. 두 번 읽었다. 그리고 전화를 걸었다.
엄마는 첫 벨이 끝나기도 전에 받았다. 휴대폰을 손에 들고 있었던 것처럼.
"브루노? 무슨 일이야? 괜찮아?"
"엄마. 끊지 마. 아니, 끊는 건 나지. 안 끊을게. 들어 봐."

그리고 다 말했다. 4월의 계단. 주말. "최소한 브루노 생각은 해." 그리고 마지막에, 갈라진 목소리로, 안 읽으면 안 나올 것 같아서 회색 종이를 보고 읽으며 봉투의 문장을 말했다.

저쪽에서 브루노가 한 번도 들어 본 적 없는 소리가 났다. 엄마가 울고 있다는 걸 알아차리는 데 시간이 걸렸다.
"아, 우리 아들. 아니야. 아니, 아니, 아니야. 절대 너 때문이 아니었어. 절대. 우리 때문이었어. 아빠와 나 사이에서 부서진 건 너 때문에 부서진 게 아니고, 너랑 같이 부서지지도 않을 거야. 너는 문제가 아니야. 너는 우리 둘 다 지키고 싶은 사람이야. 듣고 있어? 그래서 지난주에 그 음성 메시지를 남긴 거야, 네가 안 연 거. 아빠랑 내가 이번 주에 얘기하기로 했다고 알려 주려고. 그리고 지금 여기 있어."

그러고는 더 낮은 목소리가 들렸다. 누가 전화기를 받아 든 것처럼.
"브루노? 아빠야. 엄마랑 같이 있어. 얘기하러… 그래, 얘기하러 왔어. 둘 다 듣고 있었어. 말 안 해서 미안해. 우린 그게 널 지키는 건 줄 알았어."
"같이 있어?"
"오늘 밤은 같이 있어." 아빠가 천천히 말했다. "거짓말은 안 할게, 우리 챔피언. 예전처럼 다시 같이 살지는 않을 거야. 그래도 너를 위해서는 같이 있을 거야. 둘 다. 일요일에 둘이 멕시코시티로 갈게. 계단 말고 직접 만나서 제대로 설명할게. 알았지?"
"알았어." 브루노가 말했다.

47분을 통화했다. 통화 중간에 불이 들어왔는데 브루노는 알아차리지도 못했다.

창고에서 나오니 할머니는 아직 계산대에서 같은 신발 상자에 같은 봉투를 정리하고 있었다. 봉투들은 이미 한참 전에 완벽하게 정리돼 있었다. 코마는 꺼진 초 옆에서 자고 있었다.
"그래서?" 할머니가 돌아보지 않고 물었다.
"일요일에 둘 다 와요."
"그럼 일요일엔 몰레를 하마."
"할머니."
"왜?"
"고마워요."
"나한테 고마워하지 마라. 봉투는 내가 쓴 게 아니야."

브루노는 그 말을 생각보다 오래 생각했다. 그러고는 공책에서 다음 빈 쪽을 찾아, 화나지 않은 또렷한 글씨로 적었다.
*손님 11. 나. 브루노 오르테가 살라스, 14. 말하기 제일 무서웠던 걸로 계산함. 엄마가 울었다. 아빠가 같이 있었다. 나도 울었는데 그건 안 적는다. 47분 통화함. 이건 정말 말이 된다.*

#### 서랍 11의 봉투
> **두 사람 사이에서 부서진 건, 너 때문에 부서진 게 아니야.**

---

### Cajón 12 · La frase de Doña Remedios

Los papás de Bruno llegaron el domingo a las doce, en el mismo coche, sentados cada uno lo más cerca posible de su ventana. Comieron mole en la mesa de la trastienda. Hablaron mucho, lloraron un poco y se rieron más de lo que Bruno esperaba, sobre todo cuando Coma se robó un pedazo de pollo del plato de su papá y su papá no se dio cuenta hasta el final.

No iban a volver a vivir juntos. Eso quedó claro. Pero su mamá le explicó los fines de semana con un calendario que había dibujado a mano, con colores, y en el calendario había más cuadritos con su nombre que con el de cualquiera de los dos. Bruno los contó dos veces.

Se iban a llevar a Bruno el sábado siguiente, cuando empezaran las clases. Quedaba una semana.

Esa semana Bruno hizo algo que no había hecho en todo el verano: ordenar la bodega. No porque se lo pidieran. Quería dejar algo hecho.

Fue el martes cuando encontró la caja.

Estaba en la repisa de arriba, junto a unas latas de pintura verde. Era una caja de galletas danesas, de lámina azul, y adentro había sobres. Pero no sobres vacíos. Sobres llenos, cerrados, cada uno con una fecha y un nombre escritos con letras distintas. Muy distintas. Unas temblorosas, otras de niño, otras de alguien que escribe rápido en el trabajo.

Y hasta arriba, uno con letra temblorosa de señor grande. Bruno no reconoció la letra, pero sí los nombres: *Aurelio y Ernesto. Para el siguiente que lo necesite.*

Bruno bajó de la escalera con la caja en los brazos y la puso sobre el mostrador. Coma se acostó encima de inmediato.

—Abuela.

Doña Remedios levantó la vista del periódico. Vio la caja. Se quitó los lentes.

—Ah —dijo—. Esa.

—Estas letras no son tuyas.

—No.

—Ninguna es tuya.

—Ninguna.

Bruno se sentó en su caja, que ya no era la caja de un niño enojado sino casi un banquito propio.

—Explícame. Y no me digas "porque no".

Doña Remedios dobló el periódico con mucho cuidado.

—Yo no escribo las frases, mijo. Nunca las he escrito. La gente viene, paga con algo verdadero y se lleva un sobre. Y cuando por fin dice lo que tenía que decir, si quiere, regresa. Escribe en un sobre nuevo la frase que le funcionó, con sus propias palabras, y me la deja. Para el siguiente. Los que escogen cajón lo meten ellos; los que no, me lo dejan y yo lo guardo en esa caja hasta que le encuentro lugar. Los hermanos de los tamales vinieron un martes que tú andabas en el mercado. Yo solo la guardo. Y cuando entra alguien, le veo la cara y sé más o menos qué cajón le toca. Eso sí lo sé hacer. Llevo cuarenta años viendo caras.

Bruno abrió la boca. La cerró.

—Entonces cuando dijiste "no leo el correo ajeno"…

—Era verdad. Es correo de unos para otros. Yo soy el cartero.

—¿Y el mío? El sobre gris. ¿Quién lo escribió?

—No sé. Alguien que tuvo catorce años antes que tú y una escalera parecida.

Bruno se quedó callado un rato largo. Afuera pasó don Chuy silbando, y alguien le gritó buenos días por su nombre.

—¿Y quién empezó esto?

Su abuela tardó en contestar. Miró hacia atrás de la caja registradora, donde estaba el cajón sin número.

—Tu abuelo.

—¿El del sombrero de palma? ¿El de la foto de abajo del mostrador?

—Ese. Se reía así todo el tiempo. Era insoportable.

Bruno casi no se acordaba de su abuelo Joaquín. Se acordaba de un señor con bigote que le enseñó a silbar con dos dedos, y de un olor a tinta, y de que se murió cuando él tenía ocho años, en invierno.

—Él abrió la tienda —dijo Doña Remedios—. Era impresor. Hacía invitaciones de boda, tarjetas, esquelas. Decía que llevaba treinta años imprimiendo las palabras de otros y que la gente no necesitaba más papel bonito; necesitaba alguien que le ayudara a encontrar qué decir. Pegó ese papel en la puerta un martes. Lo volvía a escribir cada año, con la misma tinta. Ahora lo escribo yo. Yo pensé que se había vuelto loco. Luego entró el primer cliente.

—¿Y el cajón sin número?

Coma se bajó de la caja de galletas, cruzó el mostrador y se acostó, muy derecha, justo enfrente del cajón sin número.

Doña Remedios se rio, una risa corta, casi un estornudo.

—Hasta la gata.

Se levantó. Caminó despacio hasta la caja registradora. Puso el dedo en el agujerito del cajón y no lo jaló.

—Ya sabes cómo se paga aquí —dijo Bruno, muy bajito.

Su abuela lo miró como si la hubiera agarrado en algo.

—¿Ahora tú cobras?

—Alguien tiene que hacerlo.

Doña Remedios respiró hondo. Dejó el dedo en el agujerito.

—La última mañana, tu abuelo me pidió que me quedara con él en el hospital. Que no abriera la tienda ese día. Y yo le dije que tenía clientes, que regresaba en la tarde. Que ya mero. Y abrí la tienda. Y en la tarde ya no regresé a tiempo. —La voz se le dobló un poco—. Llevo seis años abriendo esta tienda todos los días para no tener que pensar que ese día no la debí abrir. Y este cajón es de él. Lo dejó cerrado antes de irse al hospital. Me dijo "cuando estés lista". Y nunca he estado lista. Porque si lo abro y dice que estaba enojado conmigo, no sé qué hago con eso.

Bruno se levantó. Se paró junto a ella, del lado de adentro del mostrador, donde se paraban los que atendían.

—Gracias, abuela —dijo, como ella decía—. Eso es un pago completo.

Doña Remedios soltó algo que era mitad risa y mitad llanto. Jaló el cajón.

Adentro había un solo sobre. Amarillento, con la esquina comida por el tiempo, y en el frente, con letra de impresor, de las que no tiemblan: *Para Remedios. Cuando estés lista.*

Ella no lo pudo abrir. Le temblaban las manos. Se lo pasó a Bruno sin decir nada, y Bruno lo abrió con cuidado, como había visto hacerlo a don Chava frente a la fuente, con los dedos un poco torpes. Adentro había una tarjeta impresa en la imprenta de la tienda, con letras de plomo y tinta verde. Una sola línea.

Bruno la leyó en voz alta.

Su abuela se sentó en el banquito de Bruno. Se quedó mucho rato con la tarjeta en las manos. No lloró, o lloró de una manera que no hacía ruido. Coma se le subió a las piernas.

—No estaba enojado —dijo por fin.

—No.

—Tu abuelo era un exagerado. Mira nada más. Letras de plomo. Para una línea.

—Era impresor —dijo Bruno.

—Era un exagerado —repitió ella, y sonrió como Bruno no la había visto sonreír en todo el verano. Como se reía el del sombrero de palma en la foto.

---

El viernes, la víspera de irse, Bruno pidió un sobre vacío. Su abuela se lo dio sin preguntar.

Se sentó en la bodega, escribió algo, lo dobló y lo cerró. En el frente puso: *Para el siguiente que tenga catorce años y una escalera.* Lo metió en un cajón de abajo, el que tenía un rayón de escoba en la madera porque él lo había golpeado mil veces barriendo.

—¿Qué escribiste? —preguntó su abuela.

—No leo el correo ajeno, abuela. Ni tú.

Ella se rio tan fuerte que Coma se despertó.

El sábado, en la banqueta, con la maleta en el coche y sus papás esperando cada uno en su ventana, Bruno abrazó a su abuela más tiempo del que un niño de catorce años abraza a nadie delante de la gente.

—El próximo verano vengo otra vez.

—¿A barrer?

—A atender.

—Aquí no se paga sueldo.

—Ya sé cómo se paga aquí.

Antes de subirse al coche, abrió su cuaderno por última vez ese verano:

*Cliente 12. La abuela. Remedios Salas, 72. Pagó con seis años de abrir la tienda para no pensar. El abuelo no estaba enojado. El abuelo era un exagerado. Los sobres los escribe la gente. Yo también escribí uno. Tienda cerrada hasta el próximo verano. No: tienda abierta. Yo regreso.*

El coche dio la vuelta en la esquina.

Doña Remedios se quedó un momento en la banqueta, con la mano levantada aunque ya no se veía nadie. Luego entró, se puso los lentes y acomodó la tarjeta de letras de plomo en la pared de la caja registradora, junto al dibujo de Santiago y la acuarela de Marisol. Ya eran cuatro cosas.

Coma se subió al mostrador y se acostó justo en medio.

Y sonó la campanita.

#### El sobre del cajón 12

> ### Te sigo queriendo en tiempo presente.
> *I still love you in the present tense.*

#### 한국어 번역 (검토용)

### 서랍 12 · 레메디오스 할머니의 문장

브루노의 부모님은 일요일 열두 시에 같은 차를 타고 왔다. 각자 자기 쪽 창문에 최대한 붙어 앉아서. 가게 뒷방 식탁에서 몰레를 먹었다. 이야기를 많이 했고, 조금 울었고, 브루노가 생각한 것보다 많이 웃었다. 특히 코마가 아빠 접시에서 닭고기 한 조각을 훔쳐 갔는데 아빠가 끝날 때까지 몰랐을 때.

다시 같이 살지는 않을 거라고 했다. 그건 분명했다. 하지만 엄마는 손으로 직접 그린 알록달록한 달력으로 주말을 설명해 주었다. 그 달력에는 엄마나 아빠 이름보다 브루노 이름이 적힌 칸이 더 많았다. 브루노는 그걸 두 번 셌다.

개학하는 다음 토요일에 브루노를 데려가기로 했다. 일주일이 남았다.

그 주에 브루노는 여름 내내 안 하던 일을 했다. 창고 정리. 누가 시켜서가 아니었다. 뭔가 해 놓고 가고 싶었다.

상자를 찾은 건 화요일이었다.
맨 위 선반, 초록 페인트 깡통들 옆에 있었다. 파란 양철 덴마크 쿠키 상자였고, 안에 봉투들이 들어 있었다. 빈 봉투가 아니었다. 봉해진, 내용이 든 봉투들. 하나하나에 날짜와 이름이 적혀 있었는데 글씨가 다 달랐다. 아주 달랐다. 떨리는 글씨, 아이 글씨, 일하다 급히 쓰는 사람의 글씨.

그리고 그 맨 위에, 나이 든 어른의 떨리는 글씨로 쓴 봉투가 있었다. 브루노는 글씨는 몰라봤지만 이름은 알아보았다. *아우렐리오와 에르네스토. 다음에 필요한 사람에게.*

브루노는 상자를 안고 사다리에서 내려와 계산대 위에 올려놓았다. 코마가 곧장 그 위에 누웠다.
"할머니."
할머니가 신문에서 눈을 들었다. 상자를 보았다. 안경을 벗었다.
"아." 할머니가 말했다. "그거."
"이 글씨들, 할머니 글씨 아니에요."
"아니지."
"하나도 할머니 거 아니에요."
"하나도."

브루노는 자기 상자에 앉았다. 이제 그건 화난 아이의 상자가 아니라 거의 자기 의자였다.
"설명해 주세요. '그냥'이라고 하지 말고요."
할머니는 아주 조심스럽게 신문을 접었다.
"나는 문장을 안 써, 얘야. 한 번도 쓴 적 없어. 사람들이 와서 진짜인 걸로 값을 치르고 봉투를 가져가. 그리고 마침내 해야 할 말을 하고 나면, 원하면 다시 와. 자기한테 효과 있었던 문장을 자기 말로 새 봉투에 써서 두고 가. 다음 사람을 위해서. 서랍을 고르는 사람은 자기가 직접 넣고, 안 고르는 사람은 나한테 맡기면 자리를 찾을 때까지 그 상자에 둬. 타말레 형제는 네가 시장에 간 어느 화요일에 왔었어. 나는 그걸 보관만 해. 그리고 누가 들어오면 얼굴을 보고 대충 어느 서랍인지 알아. 그건 할 줄 알지. 40년 동안 얼굴을 봐 왔으니까."

브루노가 입을 열었다. 다시 닫았다.
"그럼 '남의 편지는 안 읽어'라고 했던 거…"
"진짜였어. 사람들이 사람들한테 보내는 편지야. 나는 집배원이고."
"그럼 내 건요? 회색 봉투. 누가 썼어요?"
"몰라. 너보다 먼저 열네 살이었고, 비슷한 계단이 있었던 누군가겠지."

브루노는 한참 말이 없었다. 밖에서 추이 아저씨가 휘파람을 불며 지나갔고, 누군가 그의 이름을 부르며 아침 인사를 했다.
"이건 누가 시작했어요?"
할머니는 대답하는 데 시간이 걸렸다. 금전등록기 뒤, 번호 없는 서랍 쪽을 보았다.
"네 할아버지."

"야자잎 모자 쓴 사람? 계산대 밑에서 나온 사진 속 그 사람?"

"그 사람. 맨날 그렇게 웃었어. 못 봐줄 정도였지."

브루노는 호아킨 할아버지가 잘 기억나지 않았다. 손가락 두 개로 휘파람 부는 법을 가르쳐 준 콧수염 아저씨, 잉크 냄새, 그리고 자기가 여덟 살 때 겨울에 돌아가셨다는 것 정도.
"할아버지가 이 가게를 열었어." 할머니가 말했다. "인쇄공이었지. 청첩장, 카드, 부고장을 찍었어. 30년 동안 남의 말을 찍어 왔는데, 사람들한테 필요한 건 예쁜 종이가 아니라 무슨 말을 해야 할지 찾게 도와주는 사람이라고 했어. 어느 화요일에 문에 그 종이를 붙였지. 해마다 같은 잉크로 다시 썼어. 지금은 내가 다시 써. 나는 미쳤구나 했어. 그러다 첫 손님이 들어왔고."
"그럼 번호 없는 서랍은요?"

코마가 쿠키 상자에서 내려와 계산대를 건너더니, 번호 없는 서랍 바로 앞에 아주 꼿꼿하게 누웠다.
할머니가 웃었다. 짧게, 거의 재채기 같은 웃음이었다.
"고양이까지."

할머니가 일어났다. 천천히 금전등록기 쪽으로 걸어갔다. 서랍의 작은 구멍에 손가락을 넣고, 당기지는 않았다.
"여기서 어떻게 값을 치르는지 알잖아요." 브루노가 아주 작게 말했다.
할머니가 무언가 들킨 사람처럼 그를 보았다.
"이제 네가 값을 받니?"
"누군가는 받아야죠."

할머니가 깊이 숨을 쉬었다. 손가락은 구멍에 둔 채였다.
"마지막 날 아침에, 네 할아버지가 병원에 같이 있어 달라고 했어. 그날은 가게 문을 열지 말라고. 그런데 나는 손님이 있다고, 오후에 돌아오겠다고 했어. 금방 온다고. 그리고 가게 문을 열었어. 오후에 제때 돌아가지 못했어." 목소리가 조금 꺾였다. "6년 동안 매일 이 가게를 열었어. 그날 열지 말았어야 했다는 생각을 안 하려고. 그리고 이 서랍은 할아버지 거야. 병원 가기 전에 잠가 두고 갔어. '준비되면'이라고 했어. 그런데 한 번도 준비가 안 됐어. 열었는데 나한테 화가 나 있었다고 쓰여 있으면, 그걸 어떻게 해야 할지 모르니까."

브루노가 일어났다. 계산대 안쪽, 손님을 맞는 사람들이 서는 자리에 할머니 옆으로 섰다.
"고마워요, 할머니." 할머니가 늘 하던 대로 말했다. "그건 값을 다 치른 거예요."
할머니가 반은 웃음이고 반은 울음인 소리를 냈다. 서랍을 당겼다.

안에는 봉투가 딱 하나 있었다. 누렇게 바랬고, 한 모서리가 세월에 갉아 먹혀 있었다. 앞면에는 떨리지 않는 인쇄공의 글씨로 적혀 있었다. *레메디오스에게. 준비되면.*

할머니는 열지 못했다. 손이 떨렸다. 아무 말 없이 브루노에게 건넸고, 브루노는 분수 앞에서 차바 할아버지가 약간 서툰 손가락으로 열던 모습 그대로 조심스럽게 열었다. 안에는 가게 인쇄기로 납 활자와 초록 잉크로 찍은 카드가 있었다. 딱 한 줄.
브루노가 소리 내 읽었다.

할머니는 브루노의 작은 의자에 앉았다. 카드를 손에 들고 오래 있었다. 울지 않았다. 아니면 소리 없이 울었다. 코마가 할머니 무릎에 올라갔다.
"화나지 않았었네." 마침내 할머니가 말했다.
"네."
"네 할아버지는 과장쟁이였어. 이것 좀 봐. 납 활자라니. 한 줄 가지고."
"인쇄공이었잖아요." 브루노가 말했다.
"과장쟁이였어." 할머니가 다시 말하고는, 브루노가 그 여름 내내 본 적 없는 얼굴로 웃었다. 사진 속 야자잎 모자 쓴 사람이 웃던 것처럼.

---

떠나기 전날인 금요일, 브루노가 빈 봉투 하나를 달라고 했다. 할머니는 묻지 않고 주었다.
브루노는 창고에 앉아 무언가 쓰고, 접고, 봉했다. 앞면에 적었다. *열네 살이고 계단이 있는 다음 사람에게.* 그리고 그걸 아래 칸 서랍, 비질하다 천 번은 부딪쳐서 나무에 빗자루 자국이 난 서랍에 넣었다.
"뭐라고 썼니?" 할머니가 물었다.
"남의 편지는 안 읽어요, 할머니. 할머니도요."
할머니가 너무 크게 웃어서 코마가 깼다.

토요일, 인도에서, 가방은 차에 실렸고 부모님은 각자 자기 창문 쪽에서 기다리는 가운데, 브루노는 열네 살 남자아이가 사람들 앞에서 누구를 안는 것보다 더 오래 할머니를 안았다.
"내년 여름에 또 올게요."
"비질하러?"
"가게 보러요."
"여긴 월급 없어."
"여기서 어떻게 값을 치르는지 알아요."

차에 타기 전, 그 여름 마지막으로 공책을 펼쳤다.
*손님 12. 할머니. 레메디오스 살라스, 72. 생각하지 않으려고 6년 동안 가게 문 연 걸로 계산함. 할아버지는 화나지 않았었다. 할아버지는 과장쟁이였다. 봉투는 사람들이 쓴다. 나도 하나 썼다. 가게는 내년 여름까지 문 닫음. 아니다. 가게는 열려 있음. 나는 돌아온다.*

차가 모퉁이를 돌았다.
할머니는 이제 아무도 보이지 않는데도 손을 든 채 잠시 인도에 서 있었다. 그러고는 들어가서 안경을 쓰고, 납 활자 카드를 금전등록기 옆 벽, 산티아고의 그림과 마리솔의 수채화 옆에 붙였다. 이제 네 가지였다.
코마가 계산대에 올라와 한가운데 누웠다.
그리고 종이 울렸다.

#### 서랍 12의 봉투
> **지금도 너를 사랑해. 현재형으로.**

---

## Final del libro / 뒷부분

### Divisor · Los sobres son tuyos ahora
*Doce frases para guardar, recortar o dejar debajo de una puerta.*

> 한국어: **구분 쪽 · 이제 봉투는 당신 거예요** · 간직하고, 오려 내고, 누군가의 문 밑에 밀어 넣을 열두 문장.

### Doce frases para recortar

| Cajón | Frase (ES) | English | 한국어 |
|---|---|---|---|
| 1 | Perdóname tarde, pero perdóname entero. | Forgive me late, but forgive me whole. | 늦게라도 용서해 줘. 대신 온전히 용서해 줘. |
| 2 | Te quiero, aunque me tiemble la voz al decirlo. | I love you, even if my voice shakes when I say it. | 사랑해, 말하면서 목소리가 떨려도. |
| 3 | Llegué tarde al adiós, pero no al cariño. | I was late for the goodbye, but not for the love. | 작별 인사엔 늦었지만, 사랑엔 늦지 않았어. |
| 4 | Estoy cansada, y eso no me hace quererte menos. | I'm tired, and that doesn't make me love you any less. | 나 지쳤어. 그래도 그게 너를 덜 사랑한다는 뜻은 아니야. |
| 5 | Una canción no se acaba mientras alguien la siga cantando. | A song isn't over while someone keeps singing it. | 노래는 누군가 계속 부르는 한 끝나지 않아. |
| 6 | Gracias por quedarte cuando irte era más fácil. | Thank you for staying when leaving was easier. | 떠나는 게 더 쉬웠을 때 곁에 있어 줘서 고마워. |
| 7 | Ser nuevo no es estar solo: es estar empezando. | Being new isn't being alone. It's beginning. | 새로 왔다는 건 혼자라는 게 아니야. 시작하고 있다는 거야. |
| 8 | Decir «todavía no» también es una forma de cuidar lo que quieres. | Saying "not yet" is also a way to take care of what you love. | "아직은 아니야"라고 말하는 것도 사랑하는 걸 지키는 방법이야. |
| 9 | Un buen día empieza cuando alguien se acuerda de tu nombre. | A good day begins when someone remembers your name. | 좋은 하루는 누군가 내 이름을 기억해 줄 때 시작돼. |
| 10 | Me debía una carta, y hoy por fin me la escribo. | I owed myself a letter, and today I finally write it. | 나한테 편지 한 통을 빚지고 있었어. 오늘 드디어 써. |
| 11 | Lo que se rompe entre ellos no se rompió por ti. | What breaks between them didn't break because of you. | 두 사람 사이에서 부서진 건, 너 때문에 부서진 게 아니야. |
| 12 | Te sigo queriendo en tiempo presente. | I still love you in the present tense. | 지금도 너를 사랑해. 현재형으로. |

*(PDF에서는 카드 12장을 한 쪽에 4장씩 오려 쓰는 점선 틀로 배치)*

### Tu sobre

En la tienda, las frases no se regalan: se pagan con algo verdadero. Este sobre es tuyo, y funciona igual.

Primero, el pago. Escribe una cosa verdadera que no le has dicho a nadie. No tiene que ser grande. Solo tiene que ser cierta.

**Lo verdadero:** ________________________________________________
________________________________________________________________

Después, la frase. ¿A quién le debes unas palabras? ¿Qué le dirías si estuvieras en su puerta?

**Para:** ______________________

**La frase:** ___________________________________________________

Cuando por fin la digas, regresa a esta página y escribe con tus palabras lo que funcionó. Así lo hacían en la tienda: para el siguiente que lo necesite.

**Lo que dije, y lo que pasó:** _______________________________________

> 한국어: **당신의 봉투**
> 가게에서 문장은 공짜가 아니에요. 진짜인 무언가로 값을 치러요. 이 봉투도 당신 거고, 똑같이 작동해요.
> 먼저 값. 아무에게도 말하지 않은 진짜인 것 하나를 적어요. 클 필요는 없어요. 사실이기만 하면 돼요. **진짜인 것:** ____
> 그다음 문장. 누구에게 말을 빚지고 있나요? 그 사람 문 앞에 서 있다면 뭐라고 할까요? **받는 사람:** ____ **문장:** ____
> 마침내 그 말을 했다면, 이 쪽으로 돌아와 효과 있었던 걸 당신의 말로 적어요. 가게에서 그랬던 것처럼, 다음에 필요한 사람을 위해서. **내가 한 말, 그리고 일어난 일:** ____

### Letra pequeña

Este libro es una obra de ficción. La tienda, Doña Remedios, Bruno, Coma y todos los clientes son inventados; cualquier parecido con personas reales es pura coincidencia, aunque ojalá existiera un callejón así en Coyoacán. Las historias y las frases son originales de CARTAVIVA y se escribieron con ayuda de herramientas de inteligencia artificial, revisadas y editadas a mano. Este libro no sustituye la ayuda de un profesional. Si algo te pesa tanto que no te deja dormir, no lo cargues solo: habla con alguien de confianza o llama gratis a la Línea de la Vida, 800 911 2000 (México, 24 horas).

*Frases que suenan.*

> 한국어: **작은 글씨**
> 이 책은 창작 소설입니다. 가게, 레메디오스 할머니, 브루노, 코마, 모든 손님은 지어낸 인물이며, 실존 인물과 닮았다면 순전히 우연입니다. 코요아칸에 그런 골목이 정말 있으면 좋겠지만요. 이야기와 문장은 CARTAVIVA의 창작물이며, 인공지능 도구의 도움을 받아 쓰고 사람이 직접 검토·편집했습니다. 이 책은 전문가의 도움을 대신하지 않습니다. 잠을 못 이룰 만큼 무거운 일이 있다면 혼자 짊어지지 마세요. 믿을 수 있는 사람과 이야기하거나 Línea de la Vida(멕시코, 24시간 무료) 800 911 2000에 전화하세요.
> *울리는 문구.*
