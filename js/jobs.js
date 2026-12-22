/* ============================================================
   CLOSET CLUB SCENARIOS  -  plain text, easy to edit.

   THE RULE: every scenario is a clothing problem, and everything
   the friend says helps you decide what to put on them.

   @ id | English theme | Japanese theme | item for the picture | its colour
   # id | who | place | weather | temperature | English title | Japanese title
   - what the friend says | Japanese            (one bubble each)
   ? rule | what they say if it is wrong | Japanese
   a* question | Japanese | answer | Japanese   (the player asks these; every answer is a clue)
   o items the friend arrives in                (optional, e.g.  o red tshirt, jeans)
   p photo sentence with the *answer* / wrong / wrong

   RULES      cap            any cap              red cap      a red one
              cap/hat        either               star tshirt  with that shape on it
              !hat           no hat               !red         nothing red
              blue*2         at least 2 blue things            colors*3   3 different colours
              #sport*2       at least 2 sporty things (cool, cute, funny, neat, formal, sport, jp ...)
   PLACES     see scenes.js and rooms.js      WEATHER  sun petals leaves rain snow stars fireworks none
   TEMPERATURE  hot warm cool cold none   (checked for you: hot = light clothes, cold = warm clothes)
   Rain is checked for you too: an umbrella or a raincoat.
   ============================================================ */
window.JOBS_TEXT = `
@ weather | Weather | 天気・きせつ | umbrella | yellow
# w1 | haru | street:gray,wet | rain | cool | It's rainy! | 雨だ！
- Oh no, it's rainy! My feet are wet! | うわ、雨だ！ 足が ぬれちゃった！
- I have no umbrella and no boots. | かさも ブーツも ないよ。
? boots | My feet are wet! | 足が ぬれちゃう！
o tshirt, shorts, sandals
p It's *rainy*. / sunny / train
# w2 | noah | snow | snow | cold | I'm cold! | さむい！
- Brrr! It's snowy. I'm so cold! | ブルブル！ 雪だ。 すごく さむい！
- My neck is cold. My hands are cold, too. | 首が さむい。 手も つめたい。
? scarf | My neck is cold! | 首が さむい！
? gloves | My hands are cold! | 手が つめたい！
o tshirt, shorts, sneakers
p I'm *cold*! / old / gold
# w3 | emma | beach | sun | hot | I'm so hot! | あつすぎる！
- It's sunny. I'm so hot in this sweater! | いい天気。 セーターが あつすぎる！
- My feet are hot in these boots, too. | ブーツで 足も あついよ。
- The sun is strong. I need a hat. | 日ざしが 強い。 ぼうしが いるね。
? !boots | My feet are hot! | 足が あつい！
? hat/cap | The sun is strong! | 日ざしが 強い！
o sweater, jeans, boots
p It's *hot* today. / hat / not
# w4 | riku | park:season=summer | sun | hot | Now it's hot! | あつくなった！
- It was cold this morning. Now it's hot! | 朝は さむかった。 今は あつい！
- I don't need my coat. I don't need my scarf. | コートは いらない。 マフラーも いらない。
? !coat/jacket | It's too hot for a coat! | コートは あつすぎる！
? !scarf | It's too hot for a scarf! | マフラーは あつすぎる！
o blue coat, red scarf, sweater, jeans, sneakers
p I don't *need* a coat. / knee / read
# w5 | mio | park:season=spring | petals | warm | Spring picnic | 春の ピクニック
- It's spring! The trees are pink. | 春だ！ 木が ピンク色だよ。
- I want to look like the flowers. | お花みたいに なりたいな。
? pink | The flowers are pink! | お花は ピンクだよ！
? flower/flowerpin/flowers | I want a flower! | お花が ほしいな！
p The trees are *pink*. / pig / ink
# w6 | sota | park:season=summer | sun | hot | Catch a bug | 虫とり
- I want to catch a bug! But bugs are fast. | 虫を とりたい！ でも 虫は 速い。
- It's very sunny in the park. | 公園は 日ざしが 強いよ。
? net | I can't catch it! I need a net! | とれない！ あみが いるよ！
? hat/cap | It's very sunny! | 日ざしが 強い！
p I can *catch* a bug. / watch / cat
# w7 | kai | beach | sun | hot | Let's go fishing | つりに 行こう
- Let's go fishing on a boat! | ボートで つりに 行こう！
- But I can't swim well. I want to be safe. | でも およぎは にがて。 あんぜんが いいな。
? fishingrod | How do I catch a fish? | どうやって 魚を つるの？
? lifejacket | I can't swim well! It's not safe! | およげないよ！ あぶない！
p Let's go *fishing*! / finish / fish
# w8 | hana | gate:gray | rain | cool | A gray day | 灰色の 日
- It's rainy every day. Everything is gray. | 毎日 雨。 ぜんぶ 灰色だよ。
- I want to be a rainbow! Three colors, please! | にじに なりたい！ 3色 おねがい！
? colors*3 | A rainbow has many colors! | にじには たくさん 色が あるよ！
? !gray/black | No gray! No black! | 灰色は いや！ 黒も いや！
p I want to be a *rainbow*! / rain / window
# w9 | amina | park:season=fall | leaves | cool | Red and yellow leaves | もみじ
- Look! The leaves are red and yellow. | 見て！ 葉っぱが 赤と 黄色だよ。
- I want to be the same colors! | わたしも おなじ 色に なりたい！
? red | The leaves are red! | 葉っぱは 赤だよ！
? yellow | The leaves are yellow, too! | 葉っぱは 黄色も あるよ！
p The leaves are *red*. / bed / read
# w10 | noah | camp:night | stars | cool | Camping at night | 夜の キャンプ
- We're camping! But it's dark. I can't see! | キャンプだ！ でも くらい。 見えないよ！
- It's a little cold at night. | 夜は ちょっと さむいね。
? lantern | It's dark! I can't see! | くらい！ 見えない！
? jacket/hoodie/cardigan/sweater/sweatshirt/coat | I'm a little cold. | ちょっと さむい。
o tshirt, shorts, sneakers
p It's *dark* at night. / duck / park
# w11 | emma | street | sun | warm | A windy day | 風の 強い日
- It's windy! My straw hat is gone! | すごい風！ むぎわらぼうしが とんでいった！
- My sunglasses are gone, too! | サングラスも なくなっちゃった！
? strawhat | My straw hat is gone! | むぎわらぼうしが ない！
? sunglasses | My sunglasses are gone! | サングラスが ない！
p It's *windy*. / window / Wendy
# w12 | ren | library | none | cool | A cold night | さむい夜
- I like books. I read at night. | 本が すき。 夜に 読むんだ。
- But my feet are cold, and I can't see the words! | でも 足が さむいし、字が 見えない！
? socks/tights | My feet are cold! | 足が さむい！
? glasses | I can't see the words! | 字が 見えない！
o pajamas
p I *read* at night. / red / lead

@ school | School | 学校 | randoseru | red
# s1 | hana | gate:season=spring | petals | warm | Good morning! | おはよう！
- Good morning! Let's go to school! | おはよう！ 学校へ 行こう！
- Wait... I have no books. I have no bag! | まって… 本が ない。 かばんが ない！
? schoolbag | Where are my books? My school bag! | 本は どこ？ ランドセル！
p Good *morning*! / evening / moon
# s2 | riku | street | sun | cool | I'm late! | ちこくだ！
- It's 8:00! I'm late for school! | 8時だ！ ちこくしちゃう！
- Oh no! I'm in my pajamas! | しまった！ パジャマの ままだ！
? !pajamas | Pajamas at school?! | 学校で パジャマ？！
? !slippers | I can't run in slippers! | スリッパじゃ 走れない！
? schoolbag | My school bag! | ランドセル！
o pajamas, slippers
p I'm *late* for school! / lake / light
# s3 | riku | ground | sun | warm | P.E. is next | つぎは 体育
- P.E. is next! We play dodgeball. | つぎは 体育！ ドッジボールだ。
- I can't play in jeans. My gym clothes, please! | ジーンズじゃ できない。 体そうふくを おねがい！
? gym | My gym shirt, please! | 体そうふくを おねがい！
? gymshorts | Gym shorts, please! | 体そうズボンを おねがい！
o sweater, jeans, sneakers
p I like *P.E.* / pea / pie
# s4 | mio | classroom:board=12:15|Lunch time! | none | none | Lunch time | 給食の 時間
- It's 12:15. I'm on lunch duty! | 12時15分。 わたしは 給食当番！
- No hair in the soup! No dirty clothes! | スープに かみの毛は だめ！ よごれた ふくも だめ！
? lunchcoat | My shirt is dirty! A lunch coat! | シャツが よごれてる！ 給食の 白衣！
? lunchcap/chefhat/bandana | Hair in the soup! A lunch cap! | スープに かみの毛が！ 給食ぼうし！
? mask | Achoo! ... A mask, please! | ハクション！ …マスクを おねがい！
p It's *lunch* time! / launch / punch
# s5 | rin | classroom:board=2:30|Cleaning time! | none | none | Cleaning time | そうじの 時間
- It's cleaning time. The floor is dirty! | そうじの 時間。 ゆかが よごれてる！
- And there is dust in my hair. Yuck! | かみの毛に ほこりも ついた。 うえっ！
? broom | The floor is dirty! A broom! | ゆかが よごれてる！ ほうき！
? bandana/cap/hat | Dust in my hair! | かみの毛に ほこりが！
p The floor is *dirty*. / thirty / dinner
# s6 | sota | lab | none | none | Science class | 理科の じっけん
- We mix colors today. Pop! It's fun! | きょうは 色を まぜるよ。 ポン！ たのしい！
- But not on my shirt! And not in my eyes! | でも シャツには いや！ 目にも いや！
? labcoat | Oh no, my shirt! | あっ、シャツが！
? goggles | Ouch, my eyes! | いたっ、目が！
o white tshirt, jeans, uwabaki
p I like *science*. / silence / seven
# s7 | emma | art | none | none | Paint, paint, paint! | 絵の具だ！
- I'm painting a picture. Oops! Paint on my shirt! | 絵を かいてるの。 わっ！ シャツに 絵の具！
- I want something over my shirt. | シャツの 上に なにか 着たいな。
- And I want to look like an artist! | それと、画家みたいに なりたい！
? apron | Paint on my shirt! | シャツに 絵の具が！
? beret | Artists have berets! | 画家は ベレーぼうだよ！
o white tshirt, skirt, sneakers, paintbrush
p I can *paint*. / pant / point
# s8 | amina | kitchen | none | none | Cooking class | 調理じっしゅう
- We're cooking today. Red tomato sauce! | きょうは 調理じっしゅう。 赤い トマトソース！
- I don't want it on my white dress! | 白い ワンピースに ついたら いや！
- And no hair in the food! | 食べものに かみの毛も だめ！
? apron | Oh no! My white dress! | きゃー！ 白い ワンピースが！
? bandana/chefhat/lunchcap | Hair in the food! | 食べものに かみの毛が！
o white dress, uwabaki
p I can *cook*. / cake / book
# s9 | ren | music | none | none | Music class | 音楽の 時間
- It's music class. Oh! Where is my recorder? | 音楽の 時間だ。 あれ、リコーダーは どこ？
- I can't play in gloves. | 手ぶくろじゃ ふけないよ。
? recorder | Where is my recorder? | リコーダーは どこ？
? !gloves | I can't play in gloves! | 手ぶくろじゃ ふけない！
o sweater, pants, uwabaki, gloves
p I play the *recorder*. / record / river
# s10 | haru | classroom:board=Evacuation drill | none | none | Safety first! | ひなん訓練
- It's an evacuation drill. Protect your head! | ひなん訓練だ。 頭を まもろう！
- We go outside now. I have no shoes! | 外へ 出るよ。 くつを はいてない！
? disaster/helmet | Protect my head! | 頭を まもらなきゃ！
? shoes | My feet! I need shoes! | 足が！ くつが いるよ！
o gym, gymshorts, socks
p *Protect* your head! / Project / Perfect
# s11 | sota | hall:title=スピーチ たいかい | none | none | A big speech | スピーチ大会
- I have a speech today. Everyone will look at me! | きょうは スピーチ。 みんなが ぼくを 見る！
- I want to look smart. Not this T-shirt! | きちんと 見せたい。 この Tシャツは だめ！
? !tshirt | Not a T-shirt! | Tシャツは だめ！
? #neat*2/#smart*2 | I want to look smart! | もっと きちんと 見せたい！
? !#funny | Don't laugh at my speech! | スピーチで わらわないで！
o yellow tshirt, shorts, sneakers
p I have a *speech*. / beach / peach
# s12 | kai | park:season=fall | leaves | cool | Field trip | 遠足
- It's a field trip! We walk for two hours. | 遠足だ！ 2時間 歩くよ。
- I can't walk far in sandals. | サンダルじゃ 遠くまで 歩けない。
- I'm thirsty already! | もう のどが かわいた！
? waterbottle | I'm thirsty! Water! | のどが かわいた！ 水！
? !sandals | My feet hurt! | 足が いたい！
o tshirt, shorts, sandals
p I'm *thirsty*. / thirty / Thursday

@ sports | Sports | スポーツ | soccerball | white
# p1 | kai | ground | sun | warm | Let's play soccer! | サッカーを しよう！
- Let's play soccer! ... Where is the ball? | サッカーしよう！ …ボールは どこ？
- And I can't kick in sandals! | それに サンダルじゃ けれない！
? soccerball | Where is the ball? | ボールは どこ？
? soccershoes/sneakers | I can't kick in these! | これじゃ けれない！
o red jersey, white shorts, sandals
p I can *play* soccer. / plate / pray
# p2 | amina | pool | sun | none | Let's swim! | およごう！
- I can swim! ... But not in a dress! | およげるよ！ …でも ワンピースじゃ むり！
- The water gets in my eyes. | 目に 水が 入るの。
? swimwear | I can't swim in this! | これじゃ およげない！
? goggles | Ouch! Water in my eyes! | いたっ！ 目に 水が！
? !shoes/boots/sandals | No shoes in the pool! | プールで くつは だめ！
o yellow dress, sandals
p I can *swim*. / sweet / swing
# p3 | rin | street | sun | cool | Skateboard time | スケボー タイム
- I'm good at skateboarding! Watch me! | スケボーが とくいなんだ！ 見てて！
- ... Ouch! My head! I want to be safe. | …いたっ！ 頭が！ あんぜんに したいな。
? skateboard | Where is my skateboard? | スケボーは どこ？
? helmet | Ouch! My head! | いたっ！ 頭が！
p I want to be *safe*. / save / five
# p4 | haru | ground:sports | sun | warm | Go, red team! | がんばれ 赤組！
- It's sports day! I'm on the red team! | 運動会だ！ ぼくは 赤組！
- Oh no! My headband is white! | しまった！ はちまきが 白だ！
? red headband/red redwhite | White is the other team! | 白は あいての 組だよ！
? !jeans/skirt | I can't run in this! | これじゃ 走れない！
o white headband, gym, gymshorts, sneakers
p I'm on the red *team*. / tea / time
# p5 | hana | ground:sports | sun | warm | Cheer for the white team | 白組を おうえん
- I hurt my leg. I can't run today. | 足を けがして、きょうは 走れないの。
- But I can cheer for the white team! | でも、白組を おうえん できるよ！
? pompoms/flag | How do I cheer? Pom-poms? A flag? | どうやって おうえんする？ ポンポン？ はた？
? white*2 | It's the white team! More white! | 白組だよ！ もっと 白を！
p I can *cheer*! / chair / cherry
# p6 | riku | ground | sun | warm | Blue from head to toe | 上から下まで 青
- Go, Blue Team! | がんばれ ブルー チーム！
- I want to be blue from head to toe! | 頭から つま先まで 青が いい！
- One, two, three blue things! | 青い ものを 1、2、3つ！
? blue*3 | Three blue things, please! | 青い ものを 3つ おねがい！
p I like *blue*. / blow / glue
# p7 | noah | ground | sun | warm | A home run! | ホームラン！
- I can hit the ball far! ... But where is my bat? | 遠くまで うてるよ！ …でも バットは どこ？
- The sun is in my eyes. I can't see the ball! | 太陽が まぶしい。 ボールが 見えない！
? bat | Where is my bat? | バットは どこ？
? cap/hat/sunglasses | The sun is in my eyes! | 太陽が まぶしい！
o baseball, sneakers
p I can *hit* the ball. / hat / hot
# p8 | ren | snow | snow | cold | Snowboarding | スノーボード
- I want to go down this mountain! Fast! | この 山を すべりたい！ 速く！
- But the snow gets in my eyes. | でも 雪が 目に 入るんだ。
? snowboard | How do I go down? | どうやって すべるの？
? goggles | Snow in my eyes! | 目に 雪が！
p I like *snow*. / now / slow
# p9 | emma | park:season=fall | leaves | cool | I run every day | 毎日 走るよ
- I run in the park every day. | 毎日 公園で 走ってるの。
- But I can't run in a long skirt and these shoes! | でも 長い スカートと この くつじゃ 走れない！
? !skirt/dress | I can't run in a skirt! | スカートじゃ 走れない！
? sneakers | I can't run in these shoes! | この くつじゃ 走れない！
o yellow longskirt, blouse, loafers
p I *run* every day. / rain / one
# p10 | riku | beach | sun | hot | The boat race | ペーロン大会
- It's the peiron boat race! The boat is fast! | ペーロン大会だ！ ボートは 速いよ！
- I don't want to fall in the sea! | 海に おちたら こわい！
- My team has red headbands. | ぼくの チームは 赤い はちまき。
? lifejacket | Splash! It's not safe! | ドボン！ あぶない！
? red headband | My team is red! | ぼくの チームは 赤だよ！
p The boat is *fast*. / first / feet
# p11 | leo | hall:title=じゅうどう たいかい | none | none | I do judo | 柔道の しあい
- It's my big judo day! | きょうは 柔道の 大会！
- Oh no... This is my soccer shirt! | しまった… これは サッカーの シャツだ！
? judo | I can't do judo in this! | これじゃ 柔道が できない！
? !jersey/cleats | No soccer clothes! | サッカーの ふくは だめ！
o yellow jersey, shorts, cleats
p I do *judo*. / juice / June
# p12 | sota | stage:show | none | none | We are number one! | ゆうしょう！
- We won! We are number one! | かった！ ぼくたちが 一番！
- I want something gold on my neck! | 首に 金色の ものが ほしい！
- But I'm still in my pajamas... | でも まだ パジャマだ…
? medal | Something gold on my neck! | 首に 金色の もの！
? !pajamas | Not in my pajamas! | パジャマは だめ！
? #sport*2 | I'm a player! Sporty clothes, please! | ぼくは 選手だよ！ スポーツの ふくを！
o pajamas, slippers
p We are *number* one! / lumber / under

@ trip | Trips | おでかけ・旅行 | backpack | blue
# t1 | amina | savanna | sun | hot | Lions in Kenya | ケニアの ライオン
- We are in Kenya! Look, a lion! | ケニアに 来たよ！ 見て、ライオン！
- I want to take a picture! | しゃしんを とりたい！
- It's so sunny here. | ここは 日ざしが 強いね。
? camera | I want to take a picture! | しゃしんを とりたいの！
? hat/cap | It's so sunny! | 日ざしが 強い！
p I see a *lion*! / line / iron
# t2 | hana | desert | sun | hot | The pyramids | ピラミッド
- Wow, the pyramids! It's very hot in Egypt. | わあ、ピラミッド！ エジプトは とても あつい。
- The sun hurts my eyes. And I'm thirsty! | 日ざしで 目が いたい。 のども かわいた！
? sunglasses | The sun hurts my eyes! | 日ざしで 目が いたい！
? waterbottle | I'm thirsty! | のどが かわいた！
p It's *hot* in Egypt. / hat / hit
# t3 | ren | london | rain | cool | Tea in London | ロンドンで お茶
- This is London. It's rainy again! | ここは ロンドン。 また 雨だ！
- I'm going to a nice tea shop. I want to look neat. | すてきな お茶の 店に 行くんだ。 きちんと したいな。
? #neat*2 | It's a nice shop! I want to look neat! | すてきな お店だよ！ きちんと したい！
? !#funny | People are looking at me! | みんなが 見てるよ！
o hoodie, shorts, sneakers
p I like *tea*. / team / ten
# t4 | mio | aurora | snow | cold | See the aurora | オーロラを 見よう
- This is Finland. It's very, very cold! | ここは フィンランド。 とっても さむい！
- The sky is beautiful! I want to take a picture. | 空が きれい！ しゃしんを とりたいな。
? camera | I want to take a picture! | しゃしんを とりたいの！
? boots | The snow is in my shoes! | くつに 雪が 入る！
o tshirt, skirt, sneakers
p The *sky* is beautiful. / ski / sly
# t5 | leo | airport | sun | warm | Family from Brazil | ブラジルの 家族
- My family is coming from Brazil today! | きょう、ブラジルから 家族が 来るんだ！
- They will look for yellow and green. | 黄色と 緑を さがしてるよ。
? yellow | They will look for yellow! | 黄色を さがしてるんだ！
? green | They will look for green! | 緑も さがしてるんだ！
p My family is from *Brazil*. / Britain / blue
# t6 | sota | farm | sun | warm | A very big zoo | 大きな 動物園
- This zoo is very big! Where are the pandas? | この 動物園は 大きいね！ パンダは どこ？
- I'm an explorer today! | きょうの ぼくは たんけん家だ！
? map | Where are the pandas? I need a map! | パンダは どこ？ 地図が いるよ！
? explorerhat | I want to look like an explorer! | たんけん家みたいに なりたい！
p Where are the *pandas*? / pants / pens
# t7 | kai | station | none | cool | Look for me! | ぼくを さがして！
- I'm at the station. There are many people! | 駅に いるよ。 人が いっぱい！
- Look for me! I have a blue jacket, | ぼくを さがして！ 青い ジャケットと、
- a white cap and a red bag. | 白い キャップと 赤い かばんだよ。
? blue jacket | I have a blue jacket! | 青い ジャケットだよ！
? white cap | I have a white cap! | 白い キャップだよ！
? red bag/backpack | I have a red bag! | 赤い かばんだよ！
p I have a *blue* jacket. / black / brown
# t8 | emma | street | sun | warm | Let's go shopping | 買いものに 行こう
- I'm going shopping. I don't want a plastic bag. | 買いものに 行くの。 レジぶくろは いらない。
- I have my own bag! | 自分の かばんを 使うよ！
- And I want new red shoes. I look good in red! | それと 赤い くつが いいな。 赤が にあうの！
? bag | I need a bag for my shopping! | 買いもの用の かばんが いる！
? red shoes/red boots/red sandals | Red shoes, please! | 赤い くつを おねがい！
p Let's go *shopping*. / ship / chopping
# t9 | poko | space | stars | none | My home is space | おうちは うちゅう
- I want to go home to space! | うちゅうの おうちに 帰りたい！
- But there is no air there. And I can't fly! | でも 空気が ないし、とべないよ！
? spacehelmet/spacesuit | There is no air! | 空気が ない！
? jetpack | I can't fly! | とべないよ！
o tshirt, shorts, sneakers
p I can *fly*! / fry / flag
# t10 | leo | onsen | none | none | The hot spring | おんせん
- Let's go to the hot spring! | おんせんに 行こう！
- No jeans, please. I want Japanese clothes. | ジーンズは いや。 日本の ふくが いいな。
- After my bath, I'm wet! | おふろの あとは びしょびしょ！
? yukata/jinbei | Japanese clothes, please! | 日本の ふくが いい！
? towel | I'm wet! A towel! | びしょびしょ！ タオル！
o tshirt, jeans, sneakers
p I like the hot *spring*. / string / sing
# t11 | noah | beach | sun | hot | Clean the beach | ビーチを きれいに
- The beach is dirty. Let's clean it! | ビーチが よごれてる。 きれいに しよう！
- Ouch! There is glass here. My feet! | いたっ！ ガラスが ある。 足が！
? bucket | Where do I put the trash? | ゴミは どこに 入れる？
? sneakers/boots/shoes | Glass! My feet! | ガラス！ 足が！
? !sandals | Glass! No sandals! | ガラス！ サンダルは だめ！
o tshirt, shorts, sandals
p Let's *clean* the beach. / cream / green
# t12 | emma | shrine | none | cool | School trip | 修学旅行
- It's our school trip! I have lunch, a towel, a map... | 修学旅行だ！ おべんとう、タオル、地図…
- This bag is too small! I need a big bag. | この かばんは 小さすぎる！ 大きいのが いる。
- And I want to take pictures. | それと、しゃしんも とりたい。
? backpack | This bag is too small! | かばんが 小さすぎる！
? camera | I want to take pictures! | しゃしんを とりたい！
o hoodie, jeans, sneakers, bag
p This bag is too *small*. / smell / tall

@ party | Parties | パーティー・行事 | cake | pink
# f1 | mio | party | none | none | It's my birthday! | わたしの たん生日！
- It's my birthday! I'm the star today! | わたしの たん生日！ きょうの 主役だよ！
- I want to look like a princess. | おひめさまみたいに なりたいな。
? party/dress | A princess has a dress! | おひめさまは ドレスだよ！
? crown | A princess has a crown! | おひめさまは かんむりだよ！
p It's my *birthday*! / Monday / bird
# f2 | haru | room | none | none | A surprise for Mio | ミオに サプライズ
- Shh! It's a surprise party for Mio! | シーッ！ ミオの サプライズ パーティー！
- Oh no! Where is the birthday cake? | しまった！ たん生日ケーキは どこ？
- Everyone has a party hat. I don't! | みんな パーティーぼうしが あるのに、ぼくは ない！
? cake | Where is the cake? | ケーキは どこ？
? partyhat | I want a party hat, too! | ぼくも パーティーぼうしが ほしい！
p *Happy* birthday! / Hungry / Have
# f3 | ren | restaurant | none | none | A nice restaurant | すてきな レストラン
- My family is at a nice restaurant tonight. | 今夜は 家族で すてきな レストラン。
- Look at me! Gym shorts and sandals! | 見てよ！ 体そうズボンと サンダルだ！
- I want a necktie. I want to look neat. | ネクタイが いいな。 きちんと したい。
? !shorts | No shorts at this restaurant! | この お店で 短パンは だめ！
? !sandals | No sandals at this restaurant! | この お店で サンダルは だめ！
? tie | A necktie, please! | ネクタイを おねがい！
? !#funny | Everyone is looking at me! | みんなが 見てるよ！
o tshirt, gym shorts, sandals
p This is a *nice* restaurant. / nine / rice
# f4 | noah | festival | fireworks | hot | Fireworks! | 花火大会！
- Wow, fireworks! Everyone has a yukata or a jinbei. | わあ、花火！ みんな ゆかたか じんべいだ。
- I want one, too! And I'm so hot! | ぼくも 着たい！ それに すごく あつい！
? jinbei/yukata | Everyone has one! | みんな 着てるよ！
? fan | I'm so hot! A paper fan! | あつい！ うちわ！
o tshirt, jeans, sneakers
p I like *fireworks*. / firemen / flowers
# f5 | poko | halloween | stars | none | Trick or treat! | ハロウィン
- It's Halloween! I'm a witch! ... Not yet. | ハロウィンだ！ まじょだよ！ …まだだけど。
- I need a black hat. And a basket for candy! | 黒い ぼうしが いるね。 おかしを 入れる かごも！
? witch | I'm a witch! | まじょだよ！
? witchhat | A witch has a black hat! | まじょは 黒い ぼうし！
? pumpkin | Where do I put my candy? | おかしは どこに 入れる？
o tshirt, shorts, sneakers
p Trick or *treat*! / tree / trip
# f6 | noah | xmas | none | none | Ho, ho, ho! | メリークリスマス！
- Ho, ho, ho! I'm Santa! | ホー ホー ホー！ サンタだよ！
- Oh no, I forgot the present! And my hat! | しまった、プレゼントを わすれた！ ぼうしも！
? santa | Santa has red clothes! | サンタの ふくは 赤だよ！
? santahat | I forgot my hat! | ぼうしを わすれた！
? present | I forgot the present! | プレゼントを わすれた！
o sweater, jeans, boots
p *Merry* Christmas! / Marry / Happy
# f7 | emma | shrine:snow | snow | none | Happy New Year! | あけまして おめでとう
- Happy New Year! I'm in jeans, but... | あけまして おめでとう！ ジーンズだけど…
- I want to wear a kimono! And a flower in my hair! | 着物が 着たいな！ かみに お花も！
? kimono/hakama | I want to wear a kimono! | 着物が 着たいな！
? flower/flowerpin | A flower in my hair! | かみに お花！
o sweater, jeans, boots
p Happy *New* Year! / Now / Knee
# f8 | rin | classroom:board=Demons out! | none | none | I'm the demon! | おにだぞ！
- Demons out! ... And I'm the demon! | おには 外！ …わたしが おに！
- I need horns! And I'm red! | つのが いるね！ それに 赤おに だよ！
? oni | A demon has horns! | おにには つのが あるよ！
? red | I'm a red demon! | 赤おに だよ！
p I'm *red*! / bed / read
# f9 | amina | lantern | stars | cool | Lantern festival | ランタンフェスティバル
- It's the lantern festival in Nagasaki! | 長崎ランタンフェスティバルだよ！
- I want a light in my hand. | 手に あかりを もちたいな。
- Red and yellow are lucky colors! | 赤と 黄色は えんぎが いい 色！
? lantern | I want a light in my hand! | 手に あかりを もちたいの！
? red | Red is lucky! | 赤は えんぎが いいよ！
? yellow | Yellow is lucky! | 黄色も えんぎが いいよ！
p Red is a *lucky* color. / lock / lunch
# f10 | hana | hall:title=ひなまつり | petals | none | Doll's Festival | ひなまつり
- It's the Doll's Festival! Look at the dolls. | ひなまつりだよ！ おひなさまを 見て。
- They have kimonos and fans. I want to be a doll! | 着物と せんすだね。 わたしも おひなさまに なりたい！
? kimono | The dolls have kimonos! | おひなさまは 着物だよ！
? fan | The dolls have fans! | おひなさまは せんすを もってるよ！
p I want to be a *doll*. / dog / ball
# f11 | haru | park:season=summer | sun | none | Children's Day | こどもの日
- It's Children's Day! I'm strong like a samurai! | こどもの日だ！ さむらいみたいに 強いぞ！
- I want to wear a samurai helmet! | かぶとを かぶりたい！
? kabuto | A samurai helmet, please! | かぶとを おねがい！
? !#cute | Not cute! Strong! | かわいいのは だめ！ 強いのが いい！
p I'm *strong*! / string / song
# f12 | emma | festival | stars | hot | The Star Festival | 七夕
- It's the Star Festival! I have a wish. | 七夕だよ！ ねがいごとが あるの。
- I want a yukata, and something yellow like a star! | ゆかたが いいな。 星みたいに 黄色い ものも！
? yukata/jinbei | I want a yukata! | ゆかたが いい！
? yellow/star/wand | Yellow like a star! | 星みたいな 黄色！
p I have a *wish*. / fish / watch
# f13 | mio | park:season=fall | stars | cool | The rabbit in the moon | お月見
- Look at the moon! There is a rabbit! | お月さまを 見て！ ウサギが いるよ！
- I want to be the rabbit in the moon! | わたしも 月の ウサギに なりたい！
? rabbit | I want to be a rabbit! | ウサギに なりたいの！
p Look at the *moon*! / moo / man
# f14 | sota | hall:title=にゅうがく おめでとう | petals | none | My sister's big day | 妹の 入学式
- My sister is a first grader today! | 妹が きょう 1年生に なるんだ！
- It's a big ceremony. No shorts! No hoodies! | 大事な 式だよ。 短パンも パーカーも だめ！
? !shorts | No shorts! It's a ceremony! | 短パンは だめ！ 式だよ！
? !hoodie | No hoodies! It's a ceremony! | パーカーは だめ！ 式だよ！
? #neat*2/#formal*2 | I want to look neat for my sister! | 妹の ために きちんと したい！
? !#funny | Not funny today! | きょうは ふざけないで！
o hoodie, gym shorts, sandals
p My *sister* is a first grader. / system / six
# f15 | riku | hall:title=そつぎょう おめでとう | petals | none | Thank you, teacher! | 卒業式
- It's the graduation ceremony. | きょうは 卒業式。
- I want to say thank you to my teacher. With flowers! | 先生に ありがとうを 言いたい。 花たばで！
- A hakama, a suit or a uniform, please. | はかまか、スーツか、せいふくを おねがい。
? flowers | Flowers for my teacher! | 先生に 花たばを！
? hakama/suit/gakuran/blazer/kimono | A hakama, a suit or a uniform! | はかまか、スーツか、せいふく！
? !#funny | Not funny today... | きょうは まじめに…
o tshirt, shorts, sneakers
p Thank you, *teacher*! / T-shirt / tea

@ job | Dream jobs | しごと | policehat | blue
# j1 | haru | kitchen | none | none | I want to be a cook | コックさんに なりたい
- I want to be a cook! This is my kitchen! | コックさんに なりたい！ ここが ぼくの キッチン！
- I want white clothes and a tall hat! | 白い ふくと せの 高い ぼうしが いいな！
? cook/chef | A cook has white clothes! | コックさんの ふくは 白だよ！
? cookhat/chefhat | A tall hat, please! | せの 高い ぼうし！
p I want to be a *cook*. / cake / kick
# j2 | leo | kitchen | none | none | The sushi chef | すし職人
- Welcome! I'm a sushi chef! ... Where is the sushi? | いらっしゃい！ すし職人だよ！ …おすしは どこ？
- Sushi chefs have a white headband and blue clothes. | すし職人は 白い はちまきに 青い ふくだよ。
? sushi | Where is the sushi? | おすしは どこ？
? white headband | A white headband! | 白い はちまき！
? blue happi/blue jinbei | Blue clothes, please! | 青い ふくを おねがい！
p I like *sushi*. / shoes / Sunday
# j3 | hana | hospital | none | none | I want to be a doctor | お医者さんに なりたい
- I want to be a doctor. I help sick people. | お医者さんに なりたいの。 病気の 人を たすけるよ。
- I listen to their hearts. Thump, thump! | 心ぞうの 音を 聞くの。 ドクン、ドクン！
- Clean, white clothes, please! | せいけつな 白い ふくを おねがい！
? stethoscope | I can't hear the heart! | 心ぞうの 音が 聞こえない！
? whitecoat/doctor | Doctors have white clothes! | お医者さんの ふくは 白だよ！
p I want to be a *doctor*. / daughter / duck
# j4 | sota | fire | sun | none | Fire! Fire! | 火事だ！
- I have a dream job. Ask me about my clothes! | なりたい しごとが あるんだ。 ふくの ことを 聞いて！
a* What do you want to be? | なにに なりたい？ | A fire fighter! | 消ぼうし！
a* What's on your head? | 頭には なにを かぶる？ | A helmet! Things fall on my head. | ヘルメット！ 上から ものが おちて くるからね。
a* What's on your feet? | 足には なにを はく？ | Big boots! The floor is wet. | 大きな ブーツ！ ゆかが ぬれて いるから。
? firefighter | I want to be a fire fighter! | 消ぼうしに なりたい！
? helmet | My head! A helmet! | 頭が！ ヘルメット！
? boots | The floor is wet! Boots! | ゆかが ぬれてる！ ブーツ！
p He is a *fire* fighter. / five / flower
# j5 | amina | street | sun | none | Stop! Police! | 止まりなさい！
- I have a dream job. Ask me about my clothes! | なりたい しごとが あるの。 ふくの ことを 聞いて！
a* What do you want to be? | なにに なりたい？ | A police officer! | けいさつかん！
a* What's on your head? | 頭には なにを かぶる？ | A blue police hat! | 青い けいさつの ぼうし！
a* How do you stop the cars? | どうやって 車を 止める？ | With a whistle! Beep! | ふえで！ ピーッ！
? police | I want to be a police officer! | けいさつかんに なりたい！
? policehat | A police hat, please! | けいさつの ぼうし！
? whistle | Stop! ... They can't hear me! | 止まって！ …聞こえてない！
p She is a *police* officer. / please / peas
# j6 | kai | airport | sun | none | I fly a plane | パイロット
- I want to fly a big plane! | 大きな ひこうきを とばしたい！
- Good morning, everyone! I'm your... pajama man?! | みなさま おはようございます！ わたしは… パジャマ男？！
? pilot | I'm a pilot! Not a pajama man! | パイロットだよ！ パジャマ男じゃ ない！
? pilothat | A pilot has a hat! | パイロットには ぼうしが いるよ！
o pajamas, slippers
p I want to be a *pilot*. / pie / pirate
# j7 | sota | space | stars | none | A walk on the moon | 月を 歩こう
- I want to walk on the moon! | 月の 上を 歩きたい！
- It's cold, and there is no air! | さむいし、空気が ないよ！
? astronaut | I'm cold! I need a space suit! | さむい！ うちゅうふくが いる！
? spacehelmet | There is no air! | 空気が ない！
p I want to go to the *moon*. / noon / mouth
# j8 | rin | stage:show | none | none | I'm a singer! | 歌手だよ！
- It's my first concert! La, la, la! | はじめての コンサート！ ラララ！
- Oh? They can't hear me! | あれ？ みんなに 聞こえてない！
- And I want to look cool! | それと、かっこよく したい！
? microphone | They can't hear me! | 聞こえてない！
? #cool*2 | I want to look cool! | かっこよく したい！
o tshirt, gym shorts, uwabaki
p I can *sing*. / sting / swing
# j9 | leo | stage:show | none | none | Rock star | ロックスター
- I'm in a rock band! It's show time! | ロックバンドに いるんだ！ ショータイム！
- Where is my guitar? And I can't see the music! | ギターは どこ？ それに がくふが 見えない！
? guitar | Where is my guitar? | ギターは どこ？
? glasses | I can't see the music! | がくふが 見えない！
p I play the *guitar*. / car / tiger
# j10 | noah | savanna | sun | hot | The elephant keeper | ゾウの しいくいん
- I take care of elephants. Splash! Mud! | ゾウの お世話を するよ。 バシャッ！ どろだ！
- My sandals are dirty. And it's so sunny! | サンダルが どろだらけ。 日ざしも 強い！
? boots | Mud on my feet! | 足が どろだらけ！
? hat/cap | It's so sunny! | 日ざしが 強い！
o tshirt, cargo, sandals
p I like *elephants*. / elevators / eleven
# j11 | riku | park:season=summer | sun | warm | The gardener | 花を そだてよう
- I grow flowers. Oh, they are thirsty! | 花を そだててるんだ。 あ、のどが かわいてる！
- The ground is wet. My shoes are dirty! | 地面が ぬれてる。 くつが よごれちゃった！
? wateringcan | The flowers are thirsty! | 花の のどが かわいてる！
? boots | The ground is wet! | 地面が ぬれてる！
o tshirt, overalls, sneakers
p I grow *flowers*. / floor / flour
# j12 | emma | stage:show | none | none | I'm a dancer | ダンサーだよ
- I'm a dancer! Turn, turn, turn! | ダンサーだよ！ くるくる くるっ！
- But I can't dance in jeans and boots! | でも ジーンズと ブーツじゃ おどれない！
- A pink skirt and dance shoes, please! | ピンクの スカートと ダンスシューズを おねがい！
? pink skirt | A pink skirt, please! | ピンクの スカート！
? ballet | I can't dance in these shoes! | この くつじゃ おどれない！
o tshirt, jeans, boots
p I can *dance*. / dense / desk
# j13 | rin | library | none | none | The detective | 名たんてい
- A book is gone! Don't worry. I'm a detective! | 本が きえた！ だいじょうぶ。 わたしは 名たんてい！
- Look, small footprints! ... They are too small to see! | 見て、小さな 足あと！ …小さすぎて 見えない！
? detectivehat | I want to look like a detective! | たんていみたいに なりたい！
? magnifyingglass | It's too small to see! | 小さすぎて 見えない！
p It's too *small*. / tall / smile

@ costume | Who am I? | わたしは だれ？ | dinosaur | green
# c1 | noah | halloween | stars | none | ROAR! | ガオー！
- Who am I? I'm green. I'm big. ROAR! | だれでしょう？ 緑色。 大きい。 ガオー！
- I lived a long, long time ago. | ずっと ずっと むかしに いたよ。
? green dinosaur | ROAR! I'm a green dinosaur! | ガオー！ 緑の きょうりゅうだよ！
p I'm a *dinosaur*! / dinner / desk
# c2 | mio | park:season=summer | sun | none | Black and white | 黒と 白
- Who am I? I'm black and white. | だれでしょう？ 黒と 白だよ。
- I'm an animal from China. I eat bamboo. | 中国の 動物。 竹を 食べるよ。
? panda | I eat bamboo! I'm a panda! | 竹を 食べる パンダだよ！
p I'm a *panda*. / pan / pencil
# c3 | kai | beach | sun | none | In the sea | 海の 中
- Who am I? I live in the sea. | だれでしょう？ 海に すんでるよ。
- I'm big. I have many teeth! Chomp! | 大きいよ。 歯が いっぱい！ ガブッ！
? shark | I have many teeth! I'm a shark! | 歯が いっぱいの サメだよ！
p I'm a *shark*. / sharp / shirt
# c4 | hana | park:season=spring | petals | none | Long ears | 長い 耳
- Who am I? I'm white. I have long ears. | だれでしょう？ 白くて、耳が 長いの。
- I can jump! Hop, hop! | ジャンプが できるよ！ ピョン、ピョン！
? white rabbit | Long ears! I'm a white rabbit! | 長い 耳！ 白い ウサギだよ！
p I have long *ears*. / eyes / years
# c5 | haru | room | none | none | Meow! | ニャー！
- Who am I? I'm orange. I like fish. Meow! | だれでしょう？ オレンジ色。 魚が すき。 ニャー！
- And I have red shoes! | それと、赤い くつを はいてるよ！
? orange cat | Meow! I'm an orange cat! | ニャー！ オレンジの ネコだよ！
? red shoes/red boots | My shoes are red! | くつは 赤だよ！
p I'm a *cat*. / cut / cap
# c6 | mio | street:gray,wet | none | none | I like rain | 雨が すき
- Who am I? I'm green. I'm small. | だれでしょう？ 緑色。 小さいよ。
- I can jump and I like rain. Ribbit! | ジャンプが できて、雨が すき。 ケロケロ！
? green frog | Ribbit! I'm a green frog! | ケロケロ！ 緑の カエルだよ！
p I like *rain*. / run / lion
# c7 | rin | shrine | none | none | You can't see me | 見つからないよ
- Who am I? Shh! You can't see me. | だれでしょう？ シーッ！ 見つからないよ。
- I'm fast. I'm quiet. I'm all in black. | 速い。 しずか。 まっ黒だよ。
? black ninja | Shh! I'm a black ninja! | シーッ！ 黒い にんじゃだよ！
? mask | You can see my face! | 顔が 見えちゃう！
p You can't *see* me. / sea / she
# c8 | riku | street | sun | none | Help! Help! | たすけて！
- Who am I? "Help! Help!" ... I'm coming! | だれでしょう？ 「たすけて！」 …今 行くぞ！
- I'm strong. I can fly. I have a red cape! | 強い。 空を とべる。 赤い マントだよ！
? superhero | I'm strong! I'm a hero! | 強いぞ！ ヒーローだ！
? red cape | I can't fly! My red cape! | とべない！ 赤い マント！
p I can *fly*! / fry / flower
# c9 | leo | stage:show | none | none | I live in a castle | お城に すんでるよ
- Who am I? I live in a big castle. | だれでしょう？ 大きな お城に すんでるよ。
- Everyone listens to me. I have gold on my head! | みんな ぼくの 言うことを 聞く。 頭に 金色の もの！
? king | I live in a castle! I'm a king! | お城に すむ 王さまだよ！
? crown | Gold on my head! | 頭に 金色の もの！
p I'm a *king*. / ring / kind
# c10 | poko | lab | none | none | Beep, beep! | ピピピ！
- Who am I? Beep, beep! I don't eat. I don't sleep. | だれでしょう？ ピピピ！ 食べない。 ねない。
- I'm not a person. I'm a machine! | 人じゃ ないよ。 きかいだよ！
? robot | Beep! I'm a robot! | ピピッ！ ロボットだよ！
p I'm a *robot*. / rabbit / boat
# c11 | ren | halloween | stars | none | Good evening... | こんばんは…
- Who am I? I sleep in the day. I don't like the sun. | だれでしょう？ 昼は ねてる。 太陽は きらい。
- I have sharp teeth. Good evening... | するどい 歯だよ。 こんばんは…
? vampire | I don't like the sun... I'm a vampire! | 太陽は きらい… バンパイアだよ！
p Good *evening*. / morning / seven
# c12 | emma | camp:night | stars | none | A forest friend | 森の 友だち
- Who am I? I'm brown. I live in the forest in Japan. | だれでしょう？ 茶色。 日本の 森に すんでるよ。
- I have a big tail. In old stories, I play tricks! | しっぽが 大きい。 むかし話では いたずらを するよ！
? brown tanuki | I'm brown! I'm a tanuki! | 茶色の タヌキだよ！
p I have a big *tail*. / tall / table

@ style | Style | おしゃれ | sunglasses | black
# y1 | haru | gate:season=spring | petals | warm | Bad hair day | ねぐせが ひどい
- Oh no! My hair is bad today! | うわっ！ きょうは ねぐせが ひどい！
- I don't want my friends to see it! | 友だちに 見られたくない！
? cap/hat/helmet/bandana | You can see my hair! | かみが 見えちゃう！
p My *hair* is bad today. / hat / chair
# y2 | poko | classroom:board=Nice to meet you! | none | none | New on Earth | ちきゅうに 来たよ
- Hello! I'm Poko. I'm new on Earth. | こんにちは！ ポコだよ。 ちきゅうに 来たばかり。
- Everyone looks at my space suit... | みんな ぼくの うちゅうふくを 見てる…
- I want to look like a student! | 小学生みたいに なりたい！
? !spacesuit | No space suit at school! | 学校で うちゅうふくは だめ！
? !#costume | Students don't wear that! | 小学生は それを 着ないよ！
? shirt/tshirt/gym/sweater/hoodie/uniform | I want school clothes! | 学校の ふくが いい！
o astronaut, boots
p *Nice* to meet you! / Rice / Nine
# y3 | sota | park:season=summer | sun | warm | I like green | 緑が すき
- I like green. I don't like red. | 緑が すき。 赤は すきじゃない。
- But look at me... Red, red, red! | でも 見て… 赤、赤、赤！
? !red | I don't like red. | 赤は すきじゃない。
? green | I like green. | 緑が すき。
o red tshirt, red shorts, sneakers
p I like *green*. / queen / grin
# y4 | emma | park:season=spring | petals | warm | No black, please | 黒は いや
- I like pink and purple! | ピンクと むらさきが すき！
- I don't like black. It's too dark. | 黒は すきじゃない。 くらいもん。
? !black | It's too dark! | くらすぎる！
? pink | I like pink! | ピンクが すき！
? purple | I like purple, too! | むらさきも すき！
o black tshirt, black pants, sneakers
p I don't like *black*. / block / back
# y5 | rin | street | sun | warm | I don't like skirts | スカートは いや
- This is my sister's skirt. I don't like skirts! | これは 姉の スカート。 スカートは すきじゃない！
- I like black, and I like sneakers. | 黒と、スニーカーが すき。
? !skirt/dress | I don't like skirts! | スカートは すきじゃない！
? black | I like black. | 黒が すき。
? sneakers | I like sneakers. | スニーカーが すき。
o pink tshirt, pink skirt, sandals
p I don't *like* skirts. / lake / look
# y6 | mio | park:season=spring | petals | warm | Two red things | 赤を 2つ
- My favorite color is red! | すきな 色は 赤！
- Two red things, please. One, two! | 赤い ものを 2つ おねがい。 1、2！
? red*2 | One... Where is number two? | 1つ… 2つめは どこ？
p I like *red*. / read / bed
# y7 | poko | stage:show | none | none | Twinkle, twinkle! | キラキラ！
- I'm a star in the school play! A yellow star! | 学校の げきで 星の 役なんだ！ 黄色い 星！
- Stars are yellow all over. Four yellow things! | 星は ぜんぶ 黄色だよ。 黄色を 4つ！
? yellow*4 | One, two, three, four! Yellow! | 1、2、3、4！ 黄色！
p I'm a yellow *star*. / start / store
# y8 | hana | art | none | none | My new T-shirt | 新しい Tシャツ
- I want a new T-shirt. Can you make it? | 新しい Tシャツが ほしいの。 作って くれる？
a* What color do you want? | なに色が いい？ | I want light blue, like the sky! | 空みたいな 水色が いい！
a* What shape do you want? | どんな 形が いい？ | I want a heart on it! | ハートの もようが いいな！
? heart tshirt | I want a heart on my T-shirt! | Tシャツに ハートの もよう！
? light blue tshirt | I want a light blue T-shirt! | 水色の Tシャツが いい！
p I want a *heart*. / hat / hurt
# y9 | leo | street | sun | warm | A lucky T-shirt | ラッキー Tシャツ
- My lucky shape is a diamond. | ラッキーな 形は ダイヤ。
- My lucky color is green. | ラッキーな 色は 緑。
- I want a very lucky T-shirt! | すごく ラッキーな Tシャツが いい！
? diamond tshirt | My lucky shape is a diamond! | ラッキーな 形は ダイヤ！
? green tshirt | My lucky color is green! | ラッキーな 色は 緑！
p Green is my lucky *color*. / collar / cola
# y10 | ren | street | sun | warm | I know what I want | これが ほしい！
- I know what I want. | ほしい ものは きまってる。
- A green cap and blue sneakers, please. | 緑の キャップと 青い スニーカーを ください。
? green cap | A green cap, please. | 緑の キャップを ください。
? blue sneakers | Blue sneakers, please. | 青い スニーカーを ください。
p I *want* a green cap. / won't / wet
# y11 | kai | gate:season=fall | leaves | cool | The twin | ふたご
- My twin brother has a blue jacket and a black cap. | ふたごの 兄は 青い ジャケットと 黒い キャップ。
- Let's trick our friends! I want to look the same! | 友だちを だまそう！ おなじ かっこうが いい！
? blue jacket | My brother's jacket is blue! | 兄の ジャケットは 青だよ！
? black cap | My brother's cap is black! | 兄の キャップは 黒だよ！
p We look the *same*. / some / name
# y12 | amina | stage:show | none | none | An old movie | むかしの えいが
- I'm in an old movie! | むかしの えいがに 出るの！
- There are no colors in old movies. Only black and white! | むかしの えいがには 色が ないの。 黒と 白だけ！
? !red/blue/yellow/green/pink/purple/orange/brown/light blue | Oops! No colors! | あっ！ 色は だめ！
? black | Black, please! | 黒を おねがい！
? white | White, please! | 白を おねがい！
o red dress, blue sneakers
p I like old *movies*. / moves / money
`;
