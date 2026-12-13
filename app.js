/* SautiLearn clickable prototype (Phase 0).
   One offline page. Kinyarwanda text needs review by a native speaker. */

// ---------- Text (English / Kinyarwanda) ----------
const TX = {
  tag:["Find your voice in English","Ijwi ryawe mu Cyongereza"],
  proto:["Trial version for testing, not the final app","Iyi ni verisiyo y'igerageza, si porogaramu ya nyuma"],
  chooseLang:["Choose your language","Hitamo ururimi"],
  yourName:["What is your name?","Witwa nde?"],
  namePh:["Your name","Izina ryawe"],
  pickPic:["Choose a picture","Hitamo ishusho"],
  cont:["Continue","Komeza"],
  back:["Back","Subira inyuma"],
  checkFirst:["Do you want to check your English level first?","Urashaka kubanza kumenya urwego rwawe mu Cyongereza?"],
  checkWhy:["A short test finds your level in each skill, so you start in the right place.","Ikizamini gito kigaragaza urwego rwawe muri buri bumenyi, kugira ngo utangirire aho bikwiye."],
  yesTest:["Yes, check my level","Yego, reba urwego rwanjye"],
  noA1:["No, start from A1","Oya, tangirira kuri A1"],
  later:["You can take the test later, at any time.","Ushobora gukora ikizamini nyuma, igihe icyo ari cyo cyose."],
  testIntro:["Level check","Isuzuma ry'urwego"],
  parts:["4 parts: listening, reading, writing and speaking.","Ibice 4: kumva, gusoma, kwandika no kuvuga."],
  noFail:["There is no pass or fail. Just do your best.","Nta gutsinda cyangwa gutsindwa. Kora uko ushoboye."],
  quiet:["Find a quiet place for the speaking part.","Shaka ahantu hatuje ku gice cyo kuvuga."],
  start:["Start","Tangira"],
  listen:["Listening","Kumva"], read:["Reading","Gusoma"], write:["Writing","Kwandika"], speak:["Speaking","Kuvuga"],
  i_listen:["Listen and choose the answer.","Umva, hanyuma uhitemo igisubizo."],
  i_read:["Read and choose the answer.","Soma, hanyuma uhitemo igisubizo."],
  i_write:["Type your answer in English.","Andika igisubizo cyawe mu Cyongereza."],
  i_speak:["Listen, then say the sentence.","Umva, hanyuma uvuge interuro."],
  play:["Play","Umva"],
  playAgain:["Play again","Ongera wumve"],
  next:["Next","Komeza"],
  check:["Check","Reba"],
  typeHere:["Type here","Andika hano"],
  record:["Tap and speak","Kanda uvuge"],
  stop:["Tap to stop","Kanda uhagarike"],
  hearMe:["Listen to yourself","Iyumve"],
  didAll:["Did you say every word?","Wavuze amagambo yose?"],
  sYes:["Yes, every word","Yego, yose"],
  sSome:["Some words","Amwe muri yo"],
  sNo:["I could not","Sinabishoboye"],
  autoNote:["In the real app, the phone checks your speaking automatically.","Muri porogaramu ya nyuma, telefone izasuzuma ubwayo uko uvuga."],
  micNo:["The microphone is not available here. In the real app, you will record your voice.","Mikoro ntiboneka hano. Muri porogaramu ya nyuma, uzafata ijwi ryawe."],
  noAudio:["Sound is not available on this device.","Ijwi ntiriboneka kuri iki gikoresho."],
  results:["Your results","Ibisubizo byawe"],
  overall:["Your English","Icyongereza cyawe"],
  plan:["Your plan","Gahunda yawe"],
  planTxt:["Your strongest skill is {best}. Practise {weak} the most. You will start at {lvl}, with extra {weak} practice in your lessons.","Ubumenyi ufitemo imbaraga ni {best}. Itoze cyane {weak}. Uzatangirira kuri {lvl}, kandi amasomo yawe azaguha imyitozo y'inyongera muri {weak}."],
  startLearn:["Start learning","Tangira kwiga"],
  hello:["Hello, {name}!","Muraho, {name}!"],
  today:["Today's lesson","Isomo ry'uyu munsi"],
  lessonName:["Unit 1 · Greetings","Igice cya 1 · Kuramukanya"],
  mins:["About 10 minutes","Iminota nka 10"],
  home:["Home","Ahabanza"], learn:["Learn","Iga"], progress:["Progress","Aho ugeze"],
  good:["Great job!","Ni byiza cyane!"],
  almost:["Almost! Try again.","Hafi! Ongera ugerageze."],
  answerIs:["The answer is:","Igisubizo ni:"],
  tryAgain:["Try again","Ongera ugerageze"],
  order:["Tap the words in the right order.","Kanda amagambo uko akurikirana."],
  gap:["Choose the missing word.","Hitamo ijambo ribura."],
  meaning:["What does this mean in English?","Bisobanura iki mu Cyongereza?"],
  sayIt:["Listen, then say it with your own name.","Umva, hanyuma ubivuge ukoresheje izina ryawe."],
  done:["Lesson complete!","Warangije isomo!"],
  doneTxt:["Your score went up. Come back tomorrow for the next lesson.","Amanota yawe yazamutse. Garuka ejo ku isomo rikurikira."],
  levelCheck:["Take a level check (any time, new questions)","Kora isuzuma ry'urwego (igihe cyose, ibibazo bishya)"],
  retakeNew:["Take the level check again (new questions)","Ongera ukore isuzuma (ibibazo bishya)"],
  retakeNote:["You can take the level check as many times as you like. The questions change every time.","Ushobora gukora isuzuma inshuro zose ushaka. Ibibazo bihinduka buri gihe."],
  newLearner:["New learner on this phone","Undi munyeshuri kuri iyi telefone"],
  bandsNote:["Each level has its own band out of 100%.","Buri rwego rufite igice cyarwo kuri 100%."],
  rwAudio:["In the real app, a Kinyarwanda speaker will read this aloud.","Muri porogaramu ya nyuma, umuntu uvuga Ikinyarwanda azabisoma mu ijwi."],
  leaveQ:["Leave the test? Your answers will not be saved.","Urava mu kizamini? Ibisubizo byawe ntibizabikwa."],
  stay:["Stay","Guma"], leave:["Leave","Sohoka"],
  newQ:["Start again for a new learner? This learner's progress on this phone will be removed.","Gutangira bundi bushya ku wundi munyeshuri? Aho uyu munyeshuri ageze kuri iyi telefone bizasibwa."],
  yes:["Yes","Yego"], no:["No","Oya"],
  of:["{a} of {b}","{a} kuri {b}"],
  notTested:["Not tested yet","Ntirarageragezwa"],
  testLen:["22 questions · about 20 minutes","Ibibazo 22 · iminota nka 20"],
  adapt:["Questions get harder or easier to match your level, from A1 to C2.","Ibibazo bigenda bikomera cyangwa byoroha bijyanye n'urwego rwawe, kuva kuri A1 kugeza kuri C2."],
  it_lc:["Listen and choose the answer.","Umva, hanyuma uhitemo igisubizo."],
  it_dict:["Listen and type exactly what you hear.","Umva, hanyuma wandike neza ibyo wumvise."],
  it_rc:["Read and choose the answer.","Soma, hanyuma uhitemo igisubizo."],
  it_ctest:["Complete the words by typing the missing letters.","Uzuza amagambo wandika inyuguti zibura."],
  it_words:["Tap every real English word.","Kanda ku magambo yose y'ukuri y'Icyongereza."],
  it_build:["Tap the words to build a correct sentence.","Kanda amagambo ukore interuro iboneye."],
  it_fix:["Correct the mistake and type the sentence again.","Kosora ikosa, hanyuma wongere wandike interuro."],
  it_free:["Write your answer in English.","Andika igisubizo cyawe mu Cyongereza."],
  it_repeat:["Listen, then repeat the sentence exactly.","Umva, hanyuma usubiremo interuro uko yakabaye."],
  it_aloud:["Read the sentence aloud.","Soma interuro mu ijwi riranguruye."],
  it_describe:["Speak about the topic. Say as much as you can.","Vuga kuri iyi ngingo. Vuga uko ushoboye kose."],
  playsLeft:["Plays left: {n}","Inshuro zisigaye: {n}"],
  aim:["Aim for about {n} words.","Gerageza kwandika amagambo nka {n}."],
  wordsN:["{n} words","Amagambo {n}"],
  noText:["The sentence is hidden. Listen carefully.","Interuro irahishwe. Umva neza."],
  speakLong:["Speak for about {n} seconds.","Vuga nk'amasegonda {n}."],
  listeningNow:["Listening… tap to stop","Ndumva… kanda uhagarike"],
  heard:["We heard:","Twumvise:"],
  howMuch:["How much did you say?","Wavuze bingana iki?"],
  sYesD:["I spoke for the whole time","Navuze igihe cyose"],
  sSomeD:["I said a few sentences","Navuze interuro nke"],
  sNoD:["I could not","Sinabishoboye"],
  range:["Likely range: {a}–{b}%","Birashoboka hagati ya {a}–{b}%"],
  estimated:["Estimate from your self-check","Ikigereranyo gishingiye ku isuzuma ryawe bwite"],
  strong:["You did well in","Wakoze neza muri"],
  focus:["Practise next","Itoze ibi bikurikira"],
  balanced:["Your four skills are at a similar level. You will start at {lvl} and practise all four skills equally.","Ubumenyi bwawe bune buri ku rwego rumwe. Uzatangirira kuri {lvl} kandi uzitoza ubumenyi bwose bune kimwe."],
  review:["Review your answers","Reba ibisubizo byawe"],
  yourAns:["Your answer","Igisubizo cyawe"],
  correct:["Correct answer","Igisubizo nyacyo"],
  model:["Example of a strong answer","Urugero rw'igisubizo cyiza"],
  rvGood:["Correct","Ni byo"], rvMid:["Partly right","Ni byo igice"], rvNo:["Practise this","Itoze iki"],
  lastReport:["See my last test report","Reba raporo y'ikizamini giheruka"],
  talk:["Talk","Ganira"],
  talkTitle:["Talk with your partner","Ganira na mugenzi wawe"],
  talkHome:["Practise a real conversation and get feedback.","Itoze ikiganiro nyacyo ubone inama."],
  talkIntro:["Have a real conversation in English. Speak or type, take your time, and get feedback at the end.","Ganira mu Cyongereza nk'uko bisanzwe. Vuga cyangwa wandike, ufate umwanya wawe, hanyuma ubone inama nyuma."],
  resume:["Continue your conversation","Komeza ikiganiro cyawe"],
  pastReports:["Your past conversations","Ibiganiro byawe byashize"],
  mins10:["About 10 minutes","Iminota nka 10"],
  typeMsg:["Type your answer","Andika igisubizo cyawe"],
  send:["Send","Ohereza"], hint:["Hint","Ubufasha"],
  tapMic:["Tap the microphone and speak","Kanda kuri mikoro uvuge"],
  endTalk:["End and get feedback","Soza, ubone inama"],
  sayFirst:["Say something first!","Banza uvuge ikintu!"],
  pauseNote:["Your conversation is saved. You can continue later.","Ikiganiro cyawe cyabitswe. Ushobora gukomeza nyuma."],
  convDone:["Conversation complete!","Ikiganiro kirarangiye!"],
  seeFb:["See my feedback","Reba inama zanjye"],
  fbTitle:["Your feedback","Inama zawe"],
  convScore:["Conversation score","Amanota y'ikiganiro"],
  answers:["{n} answers","Ibisubizo {n}"],
  evidence:["Your speaking and writing levels moved a little toward this result.","Urwego rwawe rwo kuvuga no kwandika rwegereye gato aya manota."],
  errsN:["{n} mistake(s) · accuracy {a}%","amakosa {n} · ukuri {a}%"],
  scoreHow:["This is the level your answers showed: how much you said, how complex and varied your English was, and how many mistakes you made. Correct but very simple answers show a beginner level.","Uru ni urwego ibisubizo byawe byerekanye: ibyo wavuze, uko Icyongereza cyawe gikomeye kandi gitandukanye, n'amakosa wakoze. Ibisubizo by'ukuri ariko byoroshye cyane byerekana urwego rw'abatangizi."],
  cappedNote:["This was a {lv} conversation with simple questions, so it can show at most {max}. To prove a higher level, choose a harder conversation and give longer answers with reasons and examples.","Iki cyari ikiganiro cya {lv} gifite ibibazo byoroshye, ntigishobora kwerekana urwego rurenze {max}. Kugira ngo werekane urwego rwo hejuru, hitamo ikiganiro gikomeye kandi utange ibisubizo birebire bifite impamvu n'ingero."],
  didWell:["You did well","Wakoze neza"],
  toFix:["Mistakes to fix","Amakosa yo gukosora"],
  noMistakes:["No common mistakes found. Well done!","Nta makosa asanzwe yabonetse. Wakoze neza!"],
  better:["Better:","Byaba byiza:"],
  practise:["Practise","Itoze"],
  newWords:["New words to learn","Amagambo mashya yo kwiga"],
  fluency:["Fluency","Kuvuga udategwa"],
  wpm:["Speaking speed: {n} words per minute","Umuvuduko wo kuvuga: amagambo {n} ku munota"],
  hes:["Long pauses before answering: {n}","Inshuro watinze mbere yo gusubiza: {n}"],
  avgLen:["Average answer: {n} words (aim for {m} or more)","Igisubizo kigereranyo: amagambo {n} (gerageza {m} cyangwa arenga)"],
  typedOnly:["You typed your answers. Try speaking next time!","Wanditse ibisubizo byawe. Ubutaha gerageza kuvuga!"],
  goals:["Goals for next time","Intego z'ubutaha"],
  talkAgain:["Talk again","Ongera uganire"],
  done2:["Done","Byarangiye"],
  transcript:["Read the conversation","Soma ikiganiro"],
  drillT:["Type the correct sentence","Andika interuro iboneye"],
  report:["Report this reply","Menyesha iki gisubizo"],
  reported:["Thank you. In the real app, this reply is sent for review.","Murakoze. Muri porogaramu ya nyuma, iki gisubizo kizoherezwa gusuzumwa."],
  micToType:["Voice is not available here, so please type your answers.","Ijwi ntiriboneka hano, nyamuneka andika ibisubizo byawe."],
  s_task:["You answered every question","Wasubije ibibazo byose"],
  s_long:["You gave long, full answers","Watanze ibisubizo birambuye"],
  s_conn:["You used linking words like 'because'","Wakoresheje amagambo ahuza nka 'because'"],
  s_clean:["Your sentences had no common mistakes","Interuro zawe nta makosa asanzwe zari zifite"],
  s_voice:["You practised speaking out loud","Witoje kuvuga mu ijwi"],
  s_polite:["You were polite","Wagaragaje ikinyabupfura"],
  s_variety:["You used many different words","Wakoresheje amagambo menshi atandukanye"],
  g_fix:["Practise this: {x}","Itoze ibi: {x}"],
  g_longer:["Give longer answers: add a reason with 'because'.","Tanga ibisubizo birebire: ongeraho impamvu ukoresheje 'because'."],
  g_conn:["Use linking words: because, but, so, however.","Koresha amagambo ahuza: because, but, so, however."],
  g_speak:["Speak your answers instead of typing them.","Vuga ibisubizo byawe aho kubyandika."],
  g_faster:["Try to start answering sooner. It's okay to make mistakes!","Gerageza gutangira gusubiza vuba. Gukosa ntacyo bitwaye!"],
  g_task:["Answer every question your partner asks.","Subiza ibibazo byose mugenzi wawe akubaza."],
  g_keep:["Keep it up! Try a harder conversation next.","Komereza aho! Ubutaha gerageza ikiganiro gikomeye kurushaho."],
  aiPartner:["AI partner","Mugenzi wa AI"],
  adultQ:["This conversation is for learners aged 18 and over. Are you 18 or older?","Iki kiganiro ni icy'abafite imyaka 18 kuzamura. Ufite imyaka 18 cyangwa irenga?"],
  adultWhy:["It practises polite social and dating English: meeting someone, inviting them out, and saying yes or no respectfully.","Kwitoza Icyongereza cy'imibanire n'urukundo mu kinyabupfura: guhura n'umuntu, kumutumira, no kwemera cyangwa guhakana mu cyubahiro."],
  adultYes:["Yes, I am 18 or older","Yego, mfite imyaka 18 cyangwa irenga"],
  adultNo:["No, I am under 18","Oya, mfite munsi y'imyaka 18"],
  adultNoMsg:["No problem. You have many other conversations to enjoy!","Nta kibazo. Ufite ibindi biganiro byinshi byo kwishimira!"],
  breakNote:["Great practice! Remember to rest your voice and eyes for a few minutes.","Kwitoza neza! Ibuka kuruhura ijwi n'amaso iminota mike."],
  voiceBtn:["Choose {name}'s voice","Hitamo ijwi rya {name}"],
  voiceTitle:["{name}'s voice","Ijwi rya {name}"],
  choose:["Choose","Hitamo"],
  noVoices:["No separate man's voice on this phone, so Rowan uses a deeper version of the phone's voice. For a real man's voice: Settings → Text-to-speech → Google → Install voice data → English → choose a male voice.","Nta jwi ry'umugabo riri kuri iyi telefone, Rowan akoresha ijwi rya telefone riremereye. Ku ijwi nyaryo ry'umugabo: Settings → Text-to-speech → Google → Install voice data → English → hitamo ijwi ry'umugabo."],
  voiceTone:["Tone","Imiterere y'ijwi"],
  tone_young:["Young and fresh","Gito kandi gishya"],
  tone_normal:["Natural","Bisanzwe"], tone_soft:["Softer and slower","Ryoroshye kandi buhoro"], tone_bright:["Brighter","Rirangurura"],
  voiceTip:["Tap ▶ to listen. Voices marked ✨ sound the most natural. More voices: Microsoft Edge, or your phone's text-to-speech settings.","Kanda ▶ wumve. Amajwi afite ✨ ni yo yumvikana neza kurusha. Andi majwi: Microsoft Edge, cyangwa igenamiterere rya telefone."],
  listenFirst:["Listen first","Banza wumve"],
  instTitle:["Install SautiLearn","Shyira SautiLearn kuri telefone"],
  instWhy:["Free. Works on any phone, tablet or computer, and without internet after the first time.","Ni ubuntu. Ikora kuri telefone, tablet cyangwa mudasobwa iyo ari yo yose, kandi nta interineti nyuma y'ubwa mbere."],
  offReady:["SautiLearn is saved on this device. It now opens without internet.","SautiLearn yabitswe kuri iki gikoresho. Ubu ifunguka nta interineti."],
  offTip:["Without internet you can do lessons, the level check, skills practice and guided conversations. Open AI chat needs the camp Hub. For speaking offline: Settings → Google → Voice → Offline speech recognition → English.","Nta interineti, ushobora gukora amasomo, isuzuma ry'urwego, imyitozo n'ibiganiro biyobowe. Ikiganiro cya AI gifunguye gikenera Hub y'inkambi. Kuvuga nta interineti: Settings → Google → Voice → Offline speech recognition → English."],
  apkBtn:["Download the Android app file (APK)","Kuramo porogaramu ya Android (APK)"],
  apkWhy:["Share it phone to phone by Bluetooth, Xender or ShareIt, no internet needed. When installing, allow \"install from this source\".","Yisangize telefone ku yindi ukoresheje Bluetooth, Xender cyangwa ShareIt, nta interineti. Mu gushyiramo, emera \"install from this source\"."],
  instBtn:["Install the app","Shyiramo porogaramu"],
  inst_android:["In Chrome, tap ⋮ (top right), then \"Add to Home screen\" or \"Install app\".","Muri Chrome, kanda ⋮ (hejuru iburyo), hanyuma \"Add to Home screen\" cyangwa \"Install app\"."],
  inst_ios:["In Safari, tap the Share button ⬆️, then \"Add to Home Screen\".","Muri Safari, kanda Share ⬆️, hanyuma \"Add to Home Screen\"."],
  inst_desktop:["In Chrome or Edge, click the install icon ⊕ at the right of the address bar, or menu → \"Install SautiLearn\".","Muri Chrome cyangwa Edge, kanda ikimenyetso ⊕ iburyo bw'aho wandika aderesi, cyangwa menu → \"Install SautiLearn\"."],
  inst_kaios:["Open the browser menu and choose \"Pin to Apps\".","Fungura menu ya mushakisha uhitemo \"Pin to Apps\"."],
  byAnswer:["Your answers, one by one","Ibisubizo byawe, kimwe kimwe"],
  sayInstead:["Say instead:","Vuga utya:"],
  strongerEx:["A stronger answer:","Igisubizo gikomeye:"],
  lvUp:["Great answers! The questions will now be a bit harder ({lv}).","Ibisubizo byiza! Ibibazo bigiye gukomera gato ({lv})."],
  correctWord:["correct","by'ukuri"],
  ladderNote_C:["Advanced set: 80% correct shows C1, 60% shows B2, 40% shows B1.","Ibibazo bikomeye: 80% by'ukuri byerekana C1, 60% B2, 40% B1."],
  ladderNote_B:["Intermediate set: 80% correct shows B2, 60% shows B1, 40% shows A2.","Ibibazo byo hagati: 80% by'ukuri byerekana B2, 60% B1, 40% A2."],
  ladderNote_A:["Beginner set: 80% correct shows A2.","Ibibazo by'abatangizi: 80% by'ukuri byerekana A2."],
  llExact:["Exactly what was said (words you missed or changed in green)","Ibyavuzwe neza (amagambo wasimbutse cyangwa wahinduye mu cyatsi)"],
  llTypeHow:["For full marks: every word, the right spelling, small words (a, the, to) and endings (-s, -ed), and a full stop at the end.","Ku manota yose: buri jambo, imyandikire nyayo, amagambo mato (a, the, to) n'imperuka (-s, -ed), n'akadomo ku iherezo."],
  prepRec:["Get ready. The microphone opens by itself in {s} seconds, or press Start now.","Itegure. Mikoro irafunguka ubwayo mu masegonda {s}, cyangwa ukande Tangira ubu."],
  prepType:["Get ready. You can start typing in {s} seconds, or press Start now.","Itegure. Uzatangira kwandika mu masegonda {s}, cyangwa ukande Tangira ubu."],
  autoSend:["Your answer is sent automatically when the time ends.","Igisubizo cyawe cyoherezwa ubwacyo igihe kirangiye."],
  startNow:["Start now","Tangira ubu"], doneSend:["Done, send now","Narangije, ohereza"],
  autoSendConv:["sends when you stop talking","cyoherezwa iyo uhagaze kuvuga"],
  handsFreeOn:["Hands-free: the microphone opens after your partner speaks.","Nta gukanda: mikoro irafunguka nyuma y'uko mugenzi wawe avuze."],
  idea_circular:["Your reason (\"{r}\") only repeats the question. Give a real cause.","Impamvu yawe (\"{r}\") isubiramo ikibazo gusa. Tanga impamvu nyayo."],
  idea_vague:["Your reason (\"{r}\") is too general. Say exactly why.","Impamvu yawe (\"{r}\") ni rusange cyane. Vuga neza impamvu."],
  idea_offtopic:["This answer does not answer the question. Listen to what is asked, then answer that.","Iki gisubizo ntigisubiza ikibazo. Umva icyabajijwe, hanyuma usubize icyo."],
  idea_noreason:["The question asks 'why', but your answer gives no reason.","Ikibazo kibaza 'kubera iki', ariko igisubizo cyawe nta mpamvu gitanga."],
  ideasToUse:["Ideas you could use:","Ibitekerezo wakoresha:"],
  rv_idea:["Your idea needs a real reason or example, not one that repeats the question.","Igitekerezo cyawe gikeneye impamvu nyayo cyangwa urugero, si isubiramo ikibazo."],
  fmRevised:["Your answer, revised for full marks","Igisubizo cyawe, cyanonosowe ngo kibone amanota yose"],
  fmRevisedAI:["Your answer, revised for full marks by the AI teacher","Igisubizo cyawe, cyanonosowe n'umwarimu wa AI ngo kibone amanota yose"],
  fmRevHelp:["Green = changed or added. Fill the yellow gaps with your own words, and this answer gets full marks.","Icyatsi = byahinduwe cyangwa byongewemo. Uzuza ibice by'umuhondo n'amagambo yawe, iki gisubizo kibone amanota yose."],
  fmRevHelp2:["Green = what was changed or added to get full marks.","Icyatsi = ibyahinduwe cyangwa byongewemo ngo ubone amanota yose."],
  fmWhy:["Why this gets full marks","Impamvu ibi bibona amanota yose"],
  fmTitle:["How to get full marks","Uko wabona amanota yose"],
  fmYouSaid:["What you said (mistakes marked)","Ibyo wavuze (amakosa yagaragajwe)"], fmYouWrote:["What you wrote (mistakes marked)","Ibyo wanditse (amakosa yagaragajwe)"],
  fmCorrected:["Corrected (changes in green)","Byakosowe (impinduka mu cyatsi)"], fmShouldRead:["What you should have read (missed words in green)","Ibyo wagombaga gusoma (amagambo wasimbutse mu cyatsi)"],
  fmNoErr:["No grammar mistakes found. Well done!","Nta makosa y'ikibonezamvugo yabonetse. Byiza!"],
  fmTodo:["To get full marks next time:","Kugira ngo ubone amanota yose ubutaha:"], fmModel:["A full-marks answer","Igisubizo gifite amanota yose"],
  fmConv:["For full marks, say it like this:","Kugira ngo ubone amanota yose, vuga utya:"], fmSlots:["Fill the coloured gaps with your own words.","Uzuza ibice bifite ibara n'amagambo yawe."],
  fm_point:["Add this point: <b>{p}</b>","Ongeramo iyi ngingo: <b>{p}</b>"],
  fm_longerW:["Write {n} more words (at least {m}).","Andika amagambo {n} yiyongera (nibura {m})."], fm_longerS:["Say more: about {n} more words (at least {m} in total). Add a reason and an example.","Vuga byinshi: amagambo agera kuri {n} yiyongera (nibura {m} yose). Ongeramo impamvu n'urugero."],
  fm_errs:["Fix the {n} mistake(s) shown in the corrected version.","Kosora amakosa {n} yerekanwe mu byakosowe."],
  fm_link:["Join your ideas with linking words: <b>because, however, for example, as a result, although</b>.","Huza ibitekerezo n'amagambo ahuza: <b>because, however, for example, as a result, although</b>."],
  fm_paras:["Use paragraphs: an opening, one paragraph for each main idea, and a closing.","Koresha ibika: intangiriro, igika kuri buri gitekerezo, n'umusozo."],
  fm_complex:["Use some longer sentences with <b>which, when, if, although</b>: \"I study at night, which helps me focus.\"","Koresha interuro ndende zirimo <b>which, when, if, although</b>: \"I study at night, which helps me focus.\""],
  fm_words:["Use stronger words instead of basic ones: {list}.","Koresha amagambo akomeye aho gukoresha asanzwe: {list}."],
  fm_words2:["Use a few less common, more precise words (see the full-marks answer for ideas).","Koresha amagambo make adakunze gukoreshwa kandi asobanutse (reba igisubizo gifite amanota yose)."],
  fm_clear:["Speak a little slower and say every word clearly, especially word endings (-s, -ed).","Vuga buhoro gato kandi uvuge neza buri jambo, cyane cyane imperuka (-s, -ed)."],
  fm_full:["This is full-marks work. Try the next level!","Aya ni amanota yose. Gerageza urwego rukurikira!"],
  fm_answerQ:["Answer fully (about {n} words): <i>{q}</i>","Subiza byuzuye (amagambo agera kuri {n}): <i>{q}</i>"],
  fm_readMissed:["Practise these words, then read again: <b>{w}</b>","Itoze aya magambo, hanyuma wongere usome: <b>{w}</b>"],
  rv_caps:["Use capital letters: 'I' and the first word of a sentence.","Koresha inyuguti nkuru: 'I' n'ijambo rya mbere ry'interuro."],
  rv_good:["Good answer: clear and complete.","Igisubizo cyiza: gisobanutse kandi cyuzuye."],
  rv_yesno:["Don't answer with only one word. Say a full sentence and add one detail.","Ntusubize ijambo rimwe gusa. Vuga interuro yuzuye wongereho ikintu kimwe."],
  rv_short:["Too short ({n} words). Aim for about {m} words: say what, then why.","Ni bigufi cyane (amagambo {n}). Gerageza amagambo nka {m}: vuga iki, hanyuma kubera iki."],
  rv_offq:["This didn't answer the question. Listen again and answer what was asked.","Ibi ntibisubiza ikibazo. Ongera wumve usubize icyabajijwe."],
  rv_gram:["Fix the grammar as shown above.","Kosora ikibonezamvugo nk'uko byerekanywe haruguru."],
  rv_reason:["Add a reason or example: because…, for example…","Ongeraho impamvu cyangwa urugero: because…, for example…"],
  rv_copy:["You copied the hint. Try to say it in your own words next time.","Wakoporoye inama. Ubutaha gerageza kubivuga mu magambo yawe."],
  rv_repeat:["Same as your last answer. Say something new.","Ni kimwe n'igisubizo cyawe giheruka. Vuga ikintu gishya."],
  inAppTitle:["Open SautiLearn in Chrome","Fungura SautiLearn muri Chrome"],
  inAppWhy:["You opened SautiLearn inside another app (like WhatsApp or Facebook). There, the microphone, the voices and offline use may not work. Chrome gives you every feature.","Wafunguye SautiLearn muri porogaramu indi (nka WhatsApp cyangwa Facebook). Aho, mikoro, amajwi no gukoresha nta interineti bishobora kudakora. Muri Chrome byose birakora."],
  openChrome:["Open in Chrome","Fungura muri Chrome"],
  inAppIos:["Tap ⋯ or the share button, then 'Open in Safari'.","Kanda ⋯ cyangwa buto yo gusangiza, hanyuma 'Open in Safari'."],
  hearQ:["Hear the question","Umva ikibazo"],
  noPaste:["Pasting is turned off. Type or say your own answer.","Gushyiramo ibyo wakopeye birabujijwe. Andika cyangwa uvuge igisubizo cyawe."],
  noHelper:["Automatic corrections are turned off. Use your own English.","Gukosorwa n'ibindi bikoresho birabujijwe. Koresha Icyongereza cyawe."],
  noCopy:["Copying is turned off during tasks.","Gukoporora birabujijwe mu gihe cy'imyitozo."],
  helperOn:["{h} is turned on in this browser. Please turn it off for this site: your answers must be your own English. SautiLearn already blocks it in the answer boxes.","{h} irafunguye muri iyi browser. Yizimye kuri uru rubuga: ibisubizo bigomba kuba Icyongereza cyawe. SautiLearn isanzwe iyibuza mu tuzu tw'ibisubizo."],
  awayN:["You left the app {n} time(s) during this task.","Wavuye muri porogaramu inshuro {n} muri iki gikorwa."],
  pasteN:["{n} paste or auto-correction attempt(s) were blocked.","Inshuro {n} zo gushyiramo ibyakopewe cyangwa gukosorwa byahagaritswe."],
  helperUsed:["A writing helper ({h}) was found in this browser.","Igikoresho gifasha kwandika ({h}) cyabonetse muri iyi browser."],
  fairNote:["Your score shows your real level only when you work alone.","Amanota yawe yerekana urwego rwawe nyarwo iyo ukoze wenyine."],
  timeLeft:["left","bisigaye"],
  interSpeakRule:["You will hear {n} questions, each ONE time only (no text). After each question you have {s} seconds to answer. Speak in full sentences with reasons.","Uzumva ibibazo {n}, buri kimwe inshuro IMWE gusa (nta nyandiko). Nyuma ya buri kibazo ufite amasegonda {s} yo gusubiza. Vuga interuro zuzuye zifite impamvu."],
  listenQ:["Listen to the question…","Umva ikibazo…"], answered:["Answered:","Wasubije:"],
  yourPart1:["Your first answer:","Igisubizo cyawe cya mbere:"],
  twoPartNote:["Two parts: after you submit, a follow-up question on the same topic appears (3 minutes).","Ibice bibiri: nyuma yo kohereza, haza ikibazo gikurikira ku ngingo imwe (iminota 3)."],
  lxDescA:["Listen and type · short recordings · a form with names and numbers (2 plays)","Umva wandike · amajwi magufi · ifishi y'amazina n'imibare (inshuro 2)"],
  lxDescB:["Form filling (heard once) · choose the best reply · announcements · listen and type","Ifishi (yumvwa rimwe) · hitamo igisubizo cyiza · amatangazo · umva wandike"],
  lxDescC:["Academic talk + notes · discussion or interactive listening + summary · advanced replies","Ikiganiro cy'amasomo + inyandiko · impaka cyangwa ikiganiro + incamake · ibisubizo bikomeye"],
  llTitle:["Listening lab","Ishuri ryo kumva"],
  llk_type:["Listen and type","Umva wandike"], llk_clip:["Short recordings","Amajwi magufi"], llk_form:["Form completion","Kuzuza ifishi"],
  llk_respond:["Choose a response","Hitamo igisubizo"], llk_announce:["Announcements","Amatangazo"],
  llk_lecture:["Academic talk","Ikiganiro cy'amasomo"], llk_discuss:["Discussion","Impaka"],
  llk_interact:["Interactive listening","Kumva mu kiganiro"],
  llTyped:["Type what you heard","Andika ibyo wumvise"], llSummary:["Summary of the conversation","Incamake y'ikiganiro"],
  llSpell:["Right word, but check the spelling: in the exam it must be spelled correctly.","Ijambo ni ryo, ariko reba imyandikire: mu kizamini rigomba kwandikwa neza."],
  llWho:["Who","Ninde"], onceOnly:["This recording plays only once, like in the exam.","Aya majwi yumvwa rimwe gusa, nko mu kizamini."], onceOnlyShort:["Plays once only","Yumvwa rimwe gusa"],
  played:["Played","Byumvikanye"], llGot:["{a} out of {b}","{a} kuri {b}"],
  llTypeTask:["Type exactly what you hear: every word, with correct spelling and punctuation.","Andika neza ibyo wumva: buri jambo, imyandikire n'utumenyetso nyabyo."],
  llRespTask:["Listen to the speaker ONCE. Choose the best reply.","Umva uvuga inshuro IMWE. Hitamo igisubizo cyiza."], llRespWait:["Press Play to hear the speaker.","Kanda Umva wumve uvuga."],
  llInterTask:["You will talk with them. Each line plays once; choose your best reply ({n} turns). Then write a summary in 75 seconds.","Muraganira. Buri nteruro yumvwa rimwe; hitamo igisubizo cyiza (inshuro {n}). Hanyuma wandike incamake mu masegonda 75."],
  llTurn:["Turn {a} of {b}","Inshuro {a} kuri {b}"], llBestReply:["What is the best thing to say?","Ni iki cyiza kuvuga?"], llBetter:["Better:","Byiza kurushaho:"],
  llSumTask:["Write a summary of the conversation: who, why, what was decided. Aim for 40–60 words.","Andika incamake y'ikiganiro: nde, kubera iki, ibyemejwe. Amagambo 40–60."],
  llKeyPts:["Key points","Ingingo z'ingenzi"], llPreview:["Read the questions now. You will hear the recording ONE time only, and you can answer while you listen.","Soma ibibazo ubu. Uzumva amajwi inshuro IMWE gusa, ushobora gusubiza wumva."],
  llChooseTwo:["choose TWO","hitamo BIBIRI"], seeResults:["See my results","Reba amanota yanjye"], llRaw:["{a} of {b} marks","amanota {a} kuri {b}"],
  llByType:["Your marks by task type","Amanota yawe ku bwoko bw'igikorwa"], llFocus:["What to practise next","Icyo kwitoza ubutaha"],
  lltip_type:["Listen and Type: listen once for meaning, then again for small words (a, the, to, -s, -ed). Check spelling before you submit.","Umva wandike: banza wumve igisobanuro, hanyuma amagambo mato (a, the, to, -s, -ed). Reba imyandikire mbere yo kohereza."],
  lltip_clip:["Listen for the key word in the question (when, why, how much) and for changes after 'but'.","Tegera ijambo ry'ingenzi mu kibazo (when, why, how much) n'impinduka nyuma ya 'but'."],
  lltip_form:["Forms: watch for corrections ('sorry, I mean…'), spelled names, numbers and the word limit.","Amafishi: tegera ikosorwa ('sorry, I mean…'), amazina avugwa inyuguti ku nyuguti, imibare n'umubare w'amagambo."],
  lltip_respond:["Choose the reply that fits the speaker's purpose (request, offer, complaint, suggestion), not one that repeats their words.","Hitamo igisubizo gihuye n'icyo uvuga ashaka (gusaba, gutanga, kwinubira, gutanga igitekerezo), si igisubiramo amagambo ye."],
  lltip_announce:["Announcements: ask yourself who it's for, what changed, and what people must do next.","Amatangazo: ibaze ni nde bireba, icyahindutse, n'icyo abantu bagomba gukora."],
  lltip_lecture:["Talks: follow the signposts (first, however, the key finding, to sum up) and write short notes.","Ibiganiro: kurikira amagambo ayobora (first, however, to sum up) kandi wandike ibintu bigufi."],
  lltip_discuss:["Discussions: note who suggests what and who agrees or changes their mind.","Impaka: andika uwatanze igitekerezo, uwemeye n'uwahinduye igitekerezo."],
  lltip_interact:["Interactive listening: answer the speaker's real question; in the summary say who, why and what was decided.","Kumva mu kiganiro: subiza ikibazo nyacyo; mu ncamake vuga nde, kubera iki n'ibyemejwe."],
  timeUpQ:["Time is up for this question.","Igihe cy'iki kibazo kirarangiye."],
  twoPlays:["You can play each recording only 2 times.","Buri jwi ushobora kuryumva inshuro 2 gusa."],
  clipTask:["Each question has its own recording. You can play it 2 times.","Buri kibazo gifite amajwi yacyo. Ushobora kuyumva inshuro 2."],
  dlgRule:["You will hear a conversation ONE time only. Then answer {n} questions about it. Take notes while you listen.","Uzumva ikiganiro inshuro IMWE gusa. Hanyuma usubize ibibazo {n} kuri cyo. Andika ibyo wumva."],
  dlgTip:["Listen for who wants what, the reasons (after because, but, so) and any changes of plan.","Tegera amatwi uwifuza iki, impamvu (nyuma ya because, but, so) n'impinduka z'imigambi."],
  dlgStart:["Start the conversation","Tangira ikiganiro"],
  dlgListening:["Listening… it plays only once","Turumva… cyumvwa rimwe gusa"],
  dlgAnswer:["Answer from what you heard. The conversation will not play again.","Subiza ukurikije ibyo wumvise. Ikiganiro ntikizongera kumvwa."],
  lineOf:["Part {a} of {b}","Igice {a} kuri {b}"],
  noAudioRead:["This phone cannot play the voices, so read the conversation instead.","Iyi telefone ntishobora gusoma amajwi, soma ikiganiro."],
  lateN:["{n} question(s) ran out of time. Try to answer a bit faster.","Ibibazo {n} byarangiriweho n'igihe. Gerageza gusubiza vuba gato."],
  lxDescA0:["⏱ {s} s per question · 6 short recordings, 2 plays each","⏱ {s} s ku kibazo · amajwi 6 magufi, inshuro 2 buri jwi"],
  lxDescB0:["⏱ {s} s per question · 6 everyday situations, 2 plays each","⏱ {s} s ku kibazo · ibihe 6 bya buri munsi, inshuro 2"],
  lxDescC0:["⏱ {s} s per question · one conversation, heard once, then 4–5 questions","⏱ {s} s ku kibazo · ikiganiro kimwe, cyumvwa rimwe, hanyuma ibibazo 4–5"],
  oneMin:["1 minute left!","Hasigaye umunota 1!"],
  timeUp:["Time is up! Here is your result.","Igihe kirarangiye! Dore amanota yawe."],
  timeUpSec:["Time is up for {sk}. Moving on.","Igihe cya {sk} kirarangiye. Dukomeje."],
  noTime:["no time","nta gihe"],
  timeRanOut:["Time ran out ({m} min). Unanswered questions count as wrong. Next time, keep an eye on the clock.","Igihe cyarangiye (iminota {m}). Ibibazo bidasubijwe bibarwa nk'ibitari byo. Ubutaha, jya ureba isaha."],
  timeUsed:["You finished in {u} of {m} minutes.","Warangije mu {u} ku minota {m}."],
  timeRule:["Each question has its own short timer, like in international English exams.","Buri kibazo gifite igihe gito cyacyo, nko mu bizamini mpuzamahanga by'Icyongereza."],
  offMic:["No internet: this phone cannot turn your voice into text right now.","Nta interineti: iyi telefone ntishobora guhindura ijwi ryawe inyandiko ubu."],
  kbMic:["Tap the box and press 🎤 on your keyboard to speak, or type.","Kanda mu kazu ukande 🎤 kuri clavier uvuge, cyangwa wandike."],
  kbMicLong:["Speaking without internet: tap any answer box and press 🎤 on your keyboard. Android: Gboard → Settings → Voice typing → Offline speech recognition → download English (one time, with Wi-Fi). iPhone: Settings → General → Keyboard → Enable Dictation.","Kuvuga nta interineti: kanda mu kazu k'igisubizo ukande 🎤 kuri clavier. Android: Gboard → Settings → Voice typing → Offline speech recognition → kuramo English (rimwe, ukoresheje Wi-Fi). iPhone: Settings → General → Keyboard → Enable Dictation."],
  orRate:["Or answer honestly:","Cyangwa subiza by'ukuri:"],
  spkOffTitle:["Speak without internet","Vuga nta interineti"],
  spkOffWhy:["Download English speech once (with Wi-Fi). Then speaking works with no internet and uses no data.","Kuramo ijwi ry'Icyongereza rimwe (ukoresheje Wi-Fi). Nyuma yaho kuvuga bikora nta interineti kandi nta data bitwara."],
  spkOffBtn:["Download for offline speaking","Kuramo kugira ngo uvuge nta interineti"],
  spkOffWait:["Downloading… keep the app open.","Biri gukururwa… ntufunge porogaramu."],
  spkOffOk:["Done! Speaking now works without internet.","Byakunze! Ubu kuvuga bikora nta interineti."],
  spkOffFail:["This phone could not download it. Use the 🎤 on your keyboard instead.","Iyi telefone ntiyabishoboye. Koresha 🎤 kuri clavier."],
  needNetOnce:["Connect to the internet once to download.","Fungura interineti rimwe kugira ngo ukuremo."],
  noMaleNote:["This phone has no man's voice, so Rowan uses a deeper version of the phone's voice. For a real man's voice: Play Store → install \"Speech Recognition & Synthesis by Google\" → Settings → Text-to-speech → choose Google → Install voice data → English → pick a male voice.","Iyi telefone nta jwi ry'umugabo ifite, Rowan akoresha ijwi rya telefone riremereye. Ku ijwi nyaryo ry'umugabo: Play Store → shyiramo \"Speech Recognition & Synthesis by Google\" → Settings → Text-to-speech → hitamo Google → Install voice data → English → hitamo ijwi ry'umugabo."],
  pickPartner:["Who do you want to talk with?","Urashaka kuganira na nde?"],
  topicQ:["What do you want to talk about? Any topic is fine.","Urashaka kuganira ku ki? Ingingo iyo ari yo yose ni sawa."],
  topicPh:["Type a topic, or pick one below","Andika ingingo, cyangwa uhitemo imwe hasi"],
  topicNeed:["Type a topic or pick one first.","Banza wandike cyangwa uhitemo ingingo."],
  topicBad:["Please choose a different topic.","Hitamo indi ngingo."],
  aiTitle:["Open conversations","Ibiganiro bifunguye"],
  aiIntro:["Talk about anything. Your partner answers what you really say, at your level ({lv}).","Ganira ku kintu cyose. Mugenzi wawe asubiza ibyo uvuze koko, ku rwego rwawe ({lv})."],
  aiNeedHub:["Open conversations work when your phone is on the camp's SautiLearn Hub Wi-Fi. The guided conversations below work anywhere.","Ibiganiro bifunguye bikora iyo telefone yawe iri kuri Wi-Fi ya SautiLearn Hub yo mu nkambi. Ibiganiro biyobowe biri hasi bikora aho ari ho hose."],
  guidedTitle:["Guided conversations (work anywhere)","Ibiganiro biyobowe (bikora aho ari ho hose)"],
  aiOpen:["open","bifunguye"],
  thinking:["{who} is thinking…","{who} ari gutekereza…"],
  hubLost:["The Hub is not answering. Your partner will keep it simple until it is back.","Hub ntisubiza. Mugenzi wawe azakomeza mu buryo bworoshye kugeza igarutse."],
  hubBusy:["Many learners are talking now. Please wait a moment.","Abanyeshuri benshi bari kuganira ubu. Tegereza gato."],
  fbWait:["Preparing your feedback…","Turimo gutegura inama zawe…"],
  fbWaitTxt:["Your teacher on the Hub is reading what you said. This can take up to a minute.","Mwarimu uri kuri Hub ari gusoma ibyo wavuze. Bishobora gufata umunota umwe."],
  turnsN:["{n} of {m} answers. Talk more for better feedback.","Ibisubizo {n} kuri {m}. Ganira byinshi kugira ngo ubone inama nziza."],
  aiChecked:["Also checked by the Hub's AI teacher.","Byagenzuwe kandi na mwarimu wa AI uri kuri Hub."],
  careNote:["You told your partner something hard. You are not alone. Please talk to someone you trust: a teacher, a camp social worker or a health worker.","Wabwiye mugenzi wawe ikintu kigoye. Ntabwo uri wenyine. Vugana n'umuntu wizeye: mwarimu, umukozi ushinzwe imibereho myiza mu nkambi cyangwa umukozi w'ubuzima."],
  tipLbl:["Tip","Inama"],
  aiHint:["Answer, add one more detail, then ask a question back.","Subiza, wongereho ikindi kintu kimwe, hanyuma nawe ubaze ikibazo."],
  modeQ:["How do you want to talk?","Urashaka kuganira gute?"],
  modeVideo:["Video conversation","Ikiganiro cya videwo"],
  modeAudio:["Audio conversation","Ikiganiro cy'amajwi"],
  camNote:["In video, you can turn on your camera. It stays on this phone and nothing is recorded.","Muri videwo, ushobora gufungura kamera. Iguma kuri iyi telefone kandi nta kintu gifatwa."],
  camOnBtn:["Turn on my camera","Fungura kamera yanjye"],
  camOffBtn:["Turn off my camera","Funga kamera yanjye"],
  camOffLbl:["Camera off","Kamera irafunze"],
  camNo:["The camera is not available here. You can still talk with your partner.","Kamera ntiboneka hano. Ushobora gukomeza kuganira na mugenzi wawe."],
  videoFb:["Video","Videwo"],
  camPct:["Camera on: {n}% of the conversation","Kamera yari ifunguye: {n}% by'ikiganiro"],
  facePct:["Facing the camera: {n}% of the time","Wareba kamera: {n}% by'igihe"],
  faceNote:["In the real app, your partner will also notice your eye contact and smile.","Muri porogaramu ya nyuma, mugenzi wawe azabona n'uko ureba n'uko useka."],
  bodyTip:["In interviews, look at the camera, sit up straight and smile.","Mu biganiro by'akazi, reba kamera, wicare neza kandi useke."],
  s_camera:["You kept your camera on and faced your partner","Wafunguye kamera kandi wareba mugenzi wawe"],
  g_camera:["Keep your camera on and look at it, like in a real interview.","Fungura kamera kandi uyirebe, nk'uko bigenda mu kiganiro nyacyo."]
};
const SK = ["listen","read","write","speak"];
const SKI = {listen:"🎧",read:"📖",write:"✍️",speak:"🗣️"};
const BANDS = [["A1",0,16],["A2",17,33],["B1",34,50],["B2",51,67],["C1",68,84],["C2",85,100]];
const AVATARS = ["🦁","🐘","🦒","🌻","⭐","🌍","📚","⚽"];

// ---------- Saved state ----------
const KEY = "sautilearn-prototype-v2";
function load(){ try { return JSON.parse(localStorage.getItem(KEY)); } catch(e){ return null; } }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
let S = load() || {lang:null, profile:null, results:null, lessons:0, screen:"lang"};
if (["test","testIntro","lesson","done"].includes(S.screen)) S.screen = S.profile ? "home" : "lang";
if (["convo","drill"].includes(S.screen)) S.screen = S.profile ? "talk" : "lang";

// ---------- Helpers ----------
const L = () => (S.lang === "rw" ? 1 : 0);
function t(k, vars){ const e = TX[k]; let s = e ? e[L()] : k; if (vars) for (const v in vars) s = s.split("{"+v+"}").join(vars[v]); return s; }
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function levelOf(p){ for (const b of BANDS) if (p <= b[2]) return b[0]; return "C2"; }
function scores(){ return S.results || {listen:0,read:0,write:0,speak:0}; }
function overall(){ const r = scores(); return Math.round(SK.reduce((a,k)=>a+r[k],0)/4); }
// Every sound and microphone stops when the learner leaves a screen with audio, or leaves the app.
const AUDIO_SCREENS = new Set(["convo", "prx", "ll", "lt", "test", "lesson", "bs", "wt"]);
function stopAllAudio(){
  try { speechSynthesis.cancel(); } catch(e){}
  try { if (typeof DLG_PLAYING !== "undefined" && DLG_PLAYING) DLG_PLAYING.stop(); } catch(e){}
  try { if (typeof hubAudio !== "undefined" && hubAudio){ hubAudio.pause(); hubAudio = null; } } catch(e){}
  try { if (typeof recog !== "undefined" && recog){ recog.abort(); recog = null; } } catch(e){}
  try { if (typeof convRec !== "undefined" && convRec){ convRec.abort(); convRec = null; } if (C){ C.listening = false; C.autoMicT && clearInterval(C.autoMicT); } } catch(e){}
  try { if (typeof prxRec !== "undefined" && prxRec){ const r = prxRec; prxRec = null; r.abort(); } } catch(e){}
  try { if (typeof Rec !== "undefined" && Rec.live) Rec.stop(); } catch(e){}
}
document.addEventListener("visibilitychange", () => { if (document.hidden) stopAllAudio(); });
addEventListener("pagehide", () => stopAllAudio());
function go(screen){ if (screen !== S.screen && !AUDIO_SCREENS.has(screen)) stopAllAudio(); if (screen !== "convo" && camStream) camOff(); if (screen !== "prx" && typeof prxRec !== "undefined" && prxRec) prxStopRec(); if (screen !== "lt" && typeof LT !== "undefined" && LT && LT.stage !== "done") ltAbort(); if (screen !== "ll" && screen !== "llDone" && typeof LL !== "undefined" && LL){ if (DLG_PLAYING) DLG_PLAYING.stop(); LL.end = 0; } S.screen = screen; save(); render(); window.scrollTo(0,0); }
let toastTimer;
function toast(msg){ const el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"), 3200); }
// Use a woman's or a man's voice for the chosen partner when the phone has one.
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); } catch(e){}
function hasMaleVoice(){ try { return speechSynthesis.getVoices().some(v => /^en/i.test(v.lang) && MALE_VOICE.test(v.name)); } catch(e){ return true; } }
// Men's voices across Windows/Edge, Mac/iPhone, Chrome and Android (Google TTS voice codes such as en-us-x-iom)
const MALE_VOICE = /\bmale\b|\bman\b|chilemba|elimu|abeo|luke|daniel|alex\b|fred|george|ryan|guy|david|mark|james|thomas|arthur|oliver|brian|matthew|christopher|eric\b|roger|steffan|andrew|william|liam|connor|mitchell|prabhat|aaron|gordon|rishi|reed|rocko|grandpa|ralph|-x-(iol|iom|tpd|gbb|gbd|rjs|aub|aud|end|ene)\b/i;
function africanVoice(){
  try { const u = {}; partnerVoice(u); return !!(u.voice && /^en[-_](RW|KE|TZ|UG)/i.test(u.voice.lang)); } catch(e){ return false; }
}
function partnerVoice(u){
  if (!C || !C.partner || !("speechSynthesis" in window)) return;
  // The 18+ conversations always use an adult voice; the youthful voice is for everyday practice only.
  const adultOnly = !!(C.id && (convoById(C.id) || {}).adult);
  const tone0 = S.voice && S.voice[C.partner] && S.voice[C.partner].tone;
  const youthful = C.partner === "f" && !adultOnly && (!tone0 || tone0 === "young");
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang) && (youthful || !/\b(ana|maisie|child|kid|junior)\b/i.test(v.name)));
  // East African English first (closest to how a young Rwandan speaks English), then other African English, then the rest
  const AFRICA = ["en-RW", "en-KE", "en-TZ", "en-UG", "en-NG", "en-GH", "en-ZA"];
  const fem = /-x-(iob|iog|sfg|tpc|tpf|gba|gbc|gbg|aua|auc|ena|enc)\b|\bana\b|maisie|female|woman|asilia|imani|ezinne|leah|luna|samantha|victoria|karen|moira|tessa|fiona|serena|zira|susan|hazel|libby|sonia|jenny|aria|natasha|kate|emma|amy|joanna/i;
  const mal = MALE_VOICE;
  const nat = /natural|neural|online|enhanced|premium|wavenet|studio/i;
  const pool = C.partner === "m" ? vs.filter(v => mal.test(v.name) && !fem.test(v.name)) : vs.filter(v => fem.test(v.name));
  const rank = v => { const i = AFRICA.findIndex(l => v.lang.replace("_", "-").toLowerCase().startsWith(l.toLowerCase())); return (i < 0 ? 100 : i * 2) - (nat.test(v.name) ? 1 : 0); };
  const chosen = S.voice && S.voice[C.partner] && vs.find(v => v.name === S.voice[C.partner].name);
  const young = youthful && pool.find(v => /\b(ana|maisie)\b/i.test(v.name));   // youthful neural voices (Edge: Ana, Maisie)
  const want = (adultOnly && chosen && /\b(ana|maisie)\b/i.test(chosen.name) ? null : chosen) || young || pool.slice().sort((a, b) => rank(a) - rank(b))[0];
  if (want){ try { u.voice = want; } catch(e){} u.lang = want.lang; }
  const tone = S.voice && S.voice[C.partner] && S.voice[C.partner].tone;
  const tn = adultOnly && (!tone || tone === "young") ? "bright" : (tone || (C.partner === "f" ? "young" : "normal"));
  u.pitch = {soft:0.92, bright:1.12, young:(young ? 1.05 : 1.3)}[tn] || (C.partner === "m" ? 0.95 : 1);
  // No man's voice on this phone: lower the woman's voice clearly so Rowan still sounds like a man
  if (C.partner === "m" && !(want && MALE_VOICE.test(want.name))) u.pitch = tn === "bright" ? 0.85 : 0.62;
  if (tn === "young" && u.rate) u.rate = u.rate * 1.05;
  if (tone === "soft" && u.rate) u.rate = u.rate * 0.95;
}
// Voices the learner can choose from for the selected partner (all English voices if the phone does not say which are women's or men's)
function voicesFor(g){
  if (!("speechSynthesis" in window)) return [];
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang) && (g === "f" || !/\b(ana|maisie|child|kid|junior)\b/i.test(v.name)));
  const fem = /-x-(iob|iog|sfg|tpc|tpf|gba|gbc|gbg|aua|auc|ena|enc)\b|\bana\b|maisie|female|woman|asilia|imani|ezinne|leah|luna|samantha|victoria|karen|moira|tessa|fiona|serena|zira|susan|hazel|libby|sonia|jenny|aria|natasha|kate|emma|amy|joanna/i;
  const mal = MALE_VOICE;
  const pool = vs.filter(v => g === "m" ? mal.test(v.name) && !fem.test(v.name) : fem.test(v.name));
  return pool.length ? pool : (g === "m" ? [] : vs);
}
function speak(text, rate){
  try {
    if (!("speechSynthesis" in window)) { toast(t("noAudio")); return; }
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = rate || 0.85; if (C) partnerVoice(u);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch(e){ toast(t("noAudio")); }
}
function sayInstr(key){ if (S.lang === "rw") toast(t("rwAudio")); else speak(t(key)); }
function shuffle(a){ const b = a.slice(); for (let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b; }

// ---------- Recorder ----------
const Rec = { mr:null, chunks:[], url:null, live:false, failed:false,
  async start(onStop){
    try {
      const st = await navigator.mediaDevices.getUserMedia({audio:true});
      this.chunks = []; this.mr = new MediaRecorder(st);
      this.mr.ondataavailable = e => this.chunks.push(e.data);
      this.mr.onstop = () => { st.getTracks().forEach(x=>x.stop()); if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(new Blob(this.chunks)); this.live = false; onStop(); };
      this.mr.start(); this.live = true; return true;
    } catch(e){ this.live = false; this.failed = true; return false; }
  },
  stop(){ if (this.mr && this.mr.state !== "inactive") this.mr.stop(); },
  play(){ if (this.url) new Audio(this.url).play().catch(()=>{}); },
  reset(){ this.stop(); this.live = false; this.failed = false; if (this.url) URL.revokeObjectURL(this.url); this.url = null; }
};

// ---------- Level check: adaptive A1 to C2 test ----------
// Each question has a difficulty (b) on a Rasch scale. After every answer the
// learner's ability (theta) is re-estimated and the closest unused question is
// asked next. Theta -3..+3 maps to 0..100%, so each CEFR band is one unit wide.
const LV_B = {A1:-2.5, A2:-1.5, B1:-0.5, B2:0.5, C1:1.5, C2:2.5};
const PER_SKILL = {listen:6, read:6, write:5, speak:5};
const TOTAL_Q = 22;
const BANK = [
  // Listening
  {sk:"listen",t:"lc",lv:"A1",tag:"details",audio:"My name is David. I am from Kenya.",q:"Where is David from?",opts:["Kenya","Rwanda","Uganda"],ans:0},
  {sk:"listen",t:"dict",lv:"A1",tag:"dict",audio:"I like rice."},
  {sk:"listen",t:"lc",lv:"A1",tag:"details",audio:"The bus comes at nine o'clock.",q:"When does the bus come?",opts:["At nine o'clock","At five o'clock","At twelve o'clock"],ans:0},
  {sk:"listen",t:"lc",lv:"A2",tag:"main",audio:"I usually walk to school, but today it is raining, so I am taking the bus.",q:"How is the speaker going to school today?",opts:["By bus","On foot","By bicycle"],ans:0},
  {sk:"listen",t:"dict",lv:"A2",tag:"dict",audio:"We are going to the market tomorrow."},
  {sk:"listen",t:"lc",lv:"A2",tag:"details",audio:"The shop is next to the hospital, opposite the church.",q:"Where is the shop?",opts:["Next to the hospital","Behind the school","Next to the church"],ans:0},
  {sk:"listen",t:"lc",lv:"B1",tag:"details",audio:"The clinic opens at eight, but on Saturday it opens later, at ten.",q:"When does the clinic open on Saturday?",opts:["At ten","At eight","It is closed"],ans:0},
  {sk:"listen",t:"dict",lv:"B1",tag:"dict",audio:"If it rains this afternoon, the football match will be cancelled."},
  {sk:"listen",t:"lc",lv:"B1",tag:"main",audio:"I was going to apply for the job, but I missed the deadline because nobody told me about it.",q:"Why didn't the speaker apply for the job?",opts:["Nobody told them about the deadline","They did not want the job","The job was already taken"],ans:0},
  {sk:"listen",t:"lc",lv:"B2",tag:"main",audio:"Although the new road has reduced travel time, many residents complain that it has made the area much noisier.",q:"What do many residents complain about?",opts:["The noise","The travel time","The price of transport"],ans:0},
  {sk:"listen",t:"dict",lv:"B2",tag:"dict",audio:"The committee has decided to postpone the meeting until further notice."},
  {sk:"listen",t:"lc",lv:"B2",tag:"details",audio:"Applicants who have not received a reply within two weeks should assume that their application was unsuccessful.",q:"What does it mean if you get no reply after two weeks?",opts:["Your application was not successful","Your application is still being checked","You should send it again"],ans:0},
  {sk:"listen",t:"lc",lv:"C1",tag:"main",audio:"Far from discouraging students, the stricter entry requirements appear to have attracted more ambitious applicants.",q:"What effect did the stricter requirements have?",opts:["More ambitious students applied","Fewer students applied","Students felt discouraged"],ans:0},
  {sk:"listen",t:"dict",lv:"C1",tag:"dict",audio:"Despite considerable progress, significant challenges remain in ensuring equal access to education."},
  {sk:"listen",t:"lc",lv:"C2",tag:"main",audio:"Had the authorities heeded the early warnings, the flooding might have been contained before it reached the lower valley.",q:"What is the speaker suggesting?",opts:["The flooding could have been limited if the warnings had been followed","The early warnings were wrong","The lower valley was never flooded"],ans:0},
  {sk:"listen",t:"dict",lv:"C2",tag:"dict",audio:"The findings, while preliminary, call into question several long-held assumptions about language learning."},
  // Reading
  {sk:"read",t:"rc",lv:"A1",tag:"comp",text:"Hello! I am Grace. I have one sister and two brothers.",q:"How many brothers does Grace have?",opts:["Two","One","Three"],ans:0},
  {sk:"read",t:"ctest",lv:"A1",tag:"wordform",text:"I {li|ve} in a {sm|all} house with my {fam|ily}."},
  {sk:"read",t:"words",lv:"A1",tag:"vocab",opts:["water","blonk","house","tarfle"],real:[0,2]},
  {sk:"read",t:"rc",lv:"A2",tag:"comp",text:"Library opening hours: Monday to Friday, 8:00 to 17:00. Saturday, 9:00 to 12:00. Closed on Sunday.",q:"Can you visit the library on Saturday afternoon?",opts:["No","Yes","Only after 17:00"],ans:0},
  {sk:"read",t:"ctest",lv:"A2",tag:"wordform",text:"Yesterday we {wa|lked} to the {mar|ket} and {bou|ght} some {vege|tables}."},
  {sk:"read",t:"words",lv:"A2",tag:"vocab",opts:["teacher","plorn","kitchen","wendle"],real:[0,2]},
  {sk:"read",t:"rc",lv:"B1",tag:"comp",text:"The scholarship is open to students who have finished secondary school. Applications must arrive before 15 March. Late applications will not be accepted.",q:"What happens to an application that arrives on 20 March?",opts:["It is not accepted","It is accepted","It is sent back for changes"],ans:0},
  {sk:"read",t:"ctest",lv:"B1",tag:"wordform",text:"Many young people {wa|nt} to study {abr|oad}, but the {co|st} of {educ|ation} is often too {hi|gh}."},
  {sk:"read",t:"words",lv:"B1",tag:"vocab",opts:["improve","frastle","opinion","glentify"],real:[0,2]},
  {sk:"read",t:"rc",lv:"B2",tag:"comp",text:"Mobile phones have changed how farmers get information. Instead of waiting for a monthly visit from an adviser, they can now receive weather alerts and market prices instantly. However, poor network coverage still limits these benefits in remote areas.",q:"What still limits the benefits?",opts:["Weak network coverage in remote areas","Monthly visits from advisers","The cost of weather alerts"],ans:0},
  {sk:"read",t:"ctest",lv:"B2",tag:"wordform",text:"The {gove|rnment} has {intro|duced} new {meas|ures} to {red|uce} {unemp|loyment} among {gradu|ates}."},
  {sk:"read",t:"words",lv:"B2",tag:"vocab",opts:["reluctant","plimsorate","consequence","vorbish"],real:[0,2]},
  {sk:"read",t:"rc",lv:"C1",tag:"comp",text:"Critics argue that standardized tests measure little more than a student's ability to take tests. Supporters counter that, whatever their flaws, such tests provide a common yardstick that grades from different schools cannot.",q:"What do supporters value about standardized tests?",opts:["They allow fair comparison between schools","They measure creativity well","They have no flaws"],ans:0},
  {sk:"read",t:"ctest",lv:"C1",tag:"wordform",text:"Their {fin|dings} {chal|lenge} the {wid|ely} held {assu|mption} that {bilin|gualism} {del|ays} {lang|uage} {devel|opment}."},
  {sk:"read",t:"words",lv:"C1",tag:"vocab",opts:["ubiquitous","flendrous","mitigate","sporicate"],real:[0,2]},
  {sk:"read",t:"rc",lv:"C2",tag:"comp",text:"The report's authors are at pains to stress that correlation is not causation; nonetheless, the sheer consistency of the pattern across regions makes a purely coincidental explanation increasingly hard to sustain.",q:"What is the authors' position?",opts:["They have not proved the cause, but coincidence seems unlikely","They have proved what causes the pattern","They believe the pattern is a coincidence"],ans:0},
  {sk:"read",t:"ctest",lv:"C2",tag:"wordform",text:"The {con|cept}, {thou|gh} {elu|sive}, has {pro|ved} {rema|rkably} {resil|ient} in {scho|larly} {deb|ate}."},
  {sk:"read",t:"words",lv:"C2",tag:"vocab",opts:["obfuscate","crandulent","quintessential","morbistic"],real:[0,2]},
  // Writing
  {sk:"write",t:"build",lv:"A1",tag:"order",words:["is","This","my","friend."],target:"This is my friend."},
  {sk:"write",t:"fix",lv:"A1",tag:"present",wrong:"She have a dog.",answers:["She has a dog."]},
  {sk:"write",t:"free",lv:"A1",tag:"writing",prompt:"Write one or two sentences about your family.",target:8,keys:"family|mother|father|sister|brother|parent|children|son|daughter",model:"I live with my mother and my two sisters. My father is a farmer."},
  {sk:"write",t:"build",lv:"A2",tag:"order",words:["went","Yesterday","I","to","the","market."],target:"Yesterday I went to the market."},
  {sk:"write",t:"fix",lv:"A2",tag:"past",wrong:"I didn't went to school yesterday.",answers:["I didn't go to school yesterday.","I did not go to school yesterday."]},
  {sk:"write",t:"free",lv:"A2",tag:"writing",prompt:"Describe your normal day in three sentences.",target:25,model:"I wake up at six o'clock and help my mother at home. Then I walk to school with my friends. In the evening, I study and listen to the radio."},
  {sk:"write",t:"build",lv:"B1",tag:"perfect",words:["have","since","I","here","lived","2019."],target:"I have lived here since 2019."},
  {sk:"write",t:"fix",lv:"B1",tag:"cond",wrong:"If I will have time, I will help you.",answers:["If I have time, I will help you."]},
  {sk:"write",t:"free",lv:"B1",tag:"writing",prompt:"Why do you want to learn English? Write four or five sentences.",target:50,keys:"english|learn|study|job|school|university|speak",model:"I want to learn English because it opens many doors. At school, most of our lessons are in English, so I need it to understand my teachers. I also hope to win a scholarship to study at university. Finally, English will help me speak with people from other countries."},
  {sk:"write",t:"build",lv:"B2",tag:"passive",words:["been","The","has","postponed","meeting","until","Monday."],target:"The meeting has been postponed until Monday."},
  {sk:"write",t:"fix",lv:"B2",tag:"prep",wrong:"Despite of the rain, we continued working.",answers:["Despite the rain, we continued working.","In spite of the rain, we continued working."]},
  {sk:"write",t:"free",lv:"B2",tag:"writing",prompt:"Some people think every child should learn English at primary school. Do you agree? Give your reasons.",target:80,keys:"english|child|school|agree|disagree|primary",model:"I agree that children should start learning English at primary school. Young children learn languages quickly, and an early start gives them more time to become confident. In Rwanda, English is used in secondary school and at university, so learning it early prevents many students from falling behind. However, schools also need trained teachers; otherwise, early lessons may not be effective."},
  {sk:"write",t:"build",lv:"C1",tag:"inversion",words:["Had","I","known,","I","would","have","come."],target:"Had I known, I would have come."},
  {sk:"write",t:"fix",lv:"C1",tag:"inversion",wrong:"Hardly I had arrived when the phone rang.",answers:["Hardly had I arrived when the phone rang."]},
  {sk:"write",t:"free",lv:"C1",tag:"writing",prompt:"Discuss one advantage and one disadvantage of learning online. Write a short paragraph.",target:110,model:"One clear advantage of learning online is flexibility: learners can study whenever and wherever they have a device, which matters greatly for people who work or care for their families. Moreover, digital courses can offer materials that local schools simply cannot provide. However, online learning also has a significant drawback. Without a teacher or classmates nearby, many learners struggle to stay motivated, and those with weak internet connections may be left behind altogether. Therefore, online courses work best when they are designed for offline use and combined with some form of personal support."},
  {sk:"write",t:"fix",lv:"C2",tag:"agree",wrong:"The number of refugees have increased dramatically, which raise serious questions.",answers:["The number of refugees has increased dramatically, which raises serious questions."]},
  {sk:"write",t:"free",lv:"C2",tag:"writing",prompt:"\"Education is the most powerful tool for changing a community.\" Evaluate this statement, using examples.",target:140,model:"There is considerable truth in the claim that education is the most powerful tool for changing a community, although it is rarely sufficient on its own. Education equips individuals with the knowledge and confidence to improve their own lives, and those benefits spread outward: an educated mother, for instance, is more likely to keep her children healthy and in school, while a trained nurse or teacher serves hundreds of neighbours. Nevertheless, education achieves lasting change only when other conditions are in place. Graduates need jobs, schools need qualified teachers, and learners need peace and security in order to study at all. In refugee camps, for example, students who complete secondary school often find that a lack of scholarships prevents them from going further. Education, then, is arguably the foundation of community development, but it delivers its full power only when combined with opportunity."},
  // Speaking
  {sk:"speak",t:"repeat",lv:"A1",tag:"pron",say:"Good morning."},
  {sk:"speak",t:"aloud",lv:"A1",tag:"pron",say:"My name is Grace."},
  {sk:"speak",t:"repeat",lv:"A2",tag:"pron",say:"I go to school every day."},
  {sk:"speak",t:"aloud",lv:"A2",tag:"fluency",say:"We live near the market."},
  {sk:"speak",t:"repeat",lv:"B1",tag:"fluency",say:"I would like to study nursing because I want to help people."},
  {sk:"speak",t:"aloud",lv:"B1",tag:"fluency",say:"Last year, I started learning English on my phone."},
  {sk:"speak",t:"repeat",lv:"B2",tag:"fluency",say:"The meeting has been moved to Thursday because the manager is travelling."},
  {sk:"speak",t:"describe",lv:"B2",tag:"talk",prompt:"Talk about your favourite place in your community and why you like it.",target:40,model:"My favourite place is the football field near our school. In the evening, young people meet there to play and talk. I like it because it is the only place where I can relax and forget my worries."},
  {sk:"speak",t:"repeat",lv:"C1",tag:"fluency",say:"Although the results were encouraging, the researchers warned that more evidence was needed."},
  {sk:"speak",t:"aloud",lv:"C1",tag:"pron",say:"Access to reliable information can transform the opportunities available to young people."},
  {sk:"speak",t:"repeat",lv:"C2",tag:"fluency",say:"Had the warnings been taken seriously, much of the damage could arguably have been avoided."},
  {sk:"speak",t:"describe",lv:"C2",tag:"talk",prompt:"Should refugee children first learn in their home language or in English? Give your opinion and explain why.",target:70,model:"In my opinion, children should begin learning in their home language and then move gradually into English. When young children first learn to read in a language they already speak, they understand far more and build confidence. Once they have strong foundations, learning English becomes much easier. However, refugee children also need English early, because it is the language of secondary school and of most opportunities, so both languages should be taught side by side."}
];
BANK.forEach((it, i) => { it.id = i; it.b = LV_B[it.lv]; });

const TAGS = {
  details:["listening for details","kumva ibisobanuro birambuye"],
  main:["understanding the main idea","gusobanukirwa igitekerezo nyamukuru"],
  dict:["listening and spelling","kumva no kwandika neza"],
  comp:["reading for meaning","gusoma usobanukirwa"],
  wordform:["completing words","kuzuza amagambo"],
  vocab:["vocabulary","amagambo y'Icyongereza"],
  order:["word order","uko amagambo akurikirana"],
  present:["present tense (has / have)","igihe cy'ubu (present tense)"],
  past:["past tense","igihe cyashize (past tense)"],
  perfect:["present perfect (have lived)","present perfect (have lived)"],
  cond:["sentences with 'if'","interuro zifite 'if'"],
  passive:["passive voice","passive voice"],
  prep:["prepositions and linking words","amagambo ahuza (prepositions)"],
  inversion:["advanced sentence order","imiterere y'interuro igoye"],
  agree:["subject and verb agreement","guhuza inshinga n'uwukora"],
  writing:["writing longer texts","kwandika inyandiko ndende"],
  pron:["clear pronunciation","imivugire isobanutse"],
  fluency:["speaking smoothly","kuvuga udategwa"],
  talk:["speaking at length","kuvuga igihe kirekire"]
};
const tagName = k => (TAGS[k] || [k, k])[L()];

// Text helpers
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
const wordsOf = s => norm(s).split(" ").filter(Boolean);
function lcs(a, b){
  const n = b.length; if (!a.length || !n) return 0;
  const d = new Array(n + 1).fill(0);
  for (let i = 1; i <= a.length; i++){ let prev = 0; for (let j = 1; j <= n; j++){ const tmp = d[j]; d[j] = a[i-1] === b[j-1] ? prev + 1 : Math.max(d[j], d[j-1]); prev = tmp; } }
  return d[n];
}
function ctParts(text){
  const parts = []; const re = /\{([^|}]*)\|([^}]*)\}/g; let last = 0, m;
  while ((m = re.exec(text))){ parts.push({txt:text.slice(last, m.index)}); parts.push({shown:m[1], miss:m[2]}); last = re.lastIndex; }
  parts.push({txt:text.slice(last)}); return parts;
}
const CONNECT = /\b(because|so|but|however|although|therefore|moreover|while|whereas|despite|unless|furthermore|nevertheless|consequently|otherwise|for example|for instance|on the other hand|in addition)\b/gi;
const LONG_EXP = {A1:0.05, A2:0.08, B1:0.12, B2:0.16, C1:0.2, C2:0.24};
function scoreFree(text, it){
  const w = text.trim().split(/\s+/).filter(Boolean); const wc = w.length; if (!wc) return 0;
  const len = Math.min(1, wc / it.target);
  const uniq = new Set(w.map(norm)).size / wc;
  const longW = w.filter(x => norm(x).length >= 7).length / wc;
  const rich = 0.4 * Math.min(1, uniq / 0.55) + 0.6 * Math.min(1, longW / LONG_EXP[it.lv]);
  const basic = it.lv === "A1" || it.lv === "A2";
  const conn = basic ? 1 : Math.min(1, (text.match(CONNECT) || []).length / Math.max(1, it.target / 30));
  const sents = text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
  const caps = sents.length ? sents.filter(s => /^["'(]?[A-Z0-9]/.test(s)).length / sents.length : 0;
  const ends = /[.!?]["')]?\s*$/.test(text.trim()) ? 1 : 0;
  const iLower = /(^|\s)i(\s|')/.test(text) ? 0 : 1;
  const mech = (caps + ends + iLower) / 3;
  const rel = it.keys ? (new RegExp("\\b(" + it.keys + ")", "i").test(text) ? 1 : 0.3) : 1;
  let s = 0.45 * len + 0.2 * rich + 0.15 * conn + 0.1 * mech + 0.1 * rel;
  if (wc < 0.5 * it.target) s *= wc / (0.5 * it.target);   // far too short for the task
  return Math.max(0, Math.min(1, s));
}

// Rasch ability estimate (expected a posteriori) with partial credit
const GRID = Array.from({length:81}, (_, i) => -4 + i * 0.1);
function estimate(resps){
  let post = GRID.map(th => Math.exp(-Math.pow(th + 0.5, 2) / (2 * 2 * 2)));   // wide starting assumption around B1
  for (const r of resps){
    post = post.map((v, k) => { const p = 1 / (1 + Math.exp(-(GRID[k] - r.b))); return v * Math.pow(p, r.s) * Math.pow(1 - p, 1 - r.s); });
  }
  const tot = post.reduce((a, v) => a + v, 0);
  const mean = post.reduce((a, v, k) => a + v * GRID[k], 0) / tot;
  const sd = Math.sqrt(post.reduce((a, v, k) => a + v * Math.pow(GRID[k] - mean, 2), 0) / tot);
  return {th:mean, sd};
}
const pctOf = th => Math.max(0, Math.min(100, Math.round((th + 3) / 6 * 100)));

// Speech recognition (on the device where the browser supports it)
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
// Newer Chrome can turn speech into text ON the phone (no internet, no data). We use it whenever it is installed.
let SR_LOCAL = {state:"unknown", lang:"en-US"};
async function srLocalCheck(){
  if (!SR || typeof SR.available !== "function"){ SR_LOCAL.state = "unsupported"; return SR_LOCAL; }
  let best = null;
  for (const lang of ["en-GB", "en-US"]){
    try {
      const st = await SR.available({langs:[lang], processLocally:true});
      if (st === "available"){ SR_LOCAL = {state:st, lang}; return SR_LOCAL; }
      if ((st === "downloadable" || st === "downloading") && !best) best = {state:st, lang};
    } catch(e){}
  }
  SR_LOCAL = best || {state:"unavailable", lang:"en-US"};
  return SR_LOCAL;
}
const srLocal = () => SR_LOCAL.state === "available";
// true when the microphone cannot turn speech into text right now (no internet and no on-device English)
const speechBlocked = () => !SR || (!navigator.onLine && !srLocal());
function newRec(){
  try { speechSynthesis.cancel(); } catch(e){}       // never listen while the app is talking
  const r = new SR();
  if (srLocal()){ r.lang = SR_LOCAL.lang; try { r.processLocally = true; } catch(e){} }
  else r.lang = "en-GB";
  return r;
}
const netErr = e => e && (e.error === "network" || e.error === "language-not-supported" || !navigator.onLine);
// Speaking tasks: the question is read aloud, like a real examiner
function askAloud(text, pts){
  if (!text || !("speechSynthesis" in window) || S.quietQs) return;
  const keep = C; C = {partner:S.partner || "f"};
  speak(text + (pts && pts.length ? " You should say: " + pts.map(p => p[0]).join(", ") + "." : ""), 0.9);
  C = keep;
}
function askAloudSoon(text, pts){ setTimeout(() => askAloud(text, pts), 450); }
const hearBtn = act => `<button class="say" data-a="${act}" aria-label="🔊 ${t("hearQ")}" title="${t("hearQ")}">🔊</button>`;
function micHelp(){ return !navigator.onLine ? t("offMic") : ""; }
let recog = null;
function stopRecog(){ try { if (recog) recog.abort(); } catch(e){} recog = null; if (T) T.listening = false; }
function startRecog(){
  if (speechBlocked()){ T.speechFail = true; render(); return; }
  try {
    const r = newRec(); recog = r; r.continuous = true; r.interimResults = false;
    let txt = "";
    r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) txt += e.results[i][0].transcript + " "; };
    r.onerror = () => { if (!T) return; T.speechFail = true; T.listening = false; render(); };
    r.onend = () => { if (!T || recog !== r) return; T.listening = false; if (txt.trim()) T.heard = txt.trim(); else if (!T.heard) T.speechFail = true; render(); };
    r.start(); T.listening = true; render();
  } catch(e){ T.speechFail = true; render(); }
}

let T = null; // test state
function newTest(){ integReset(); refreshBank(); T = {si:0, done:0, resp:{listen:[], read:[], write:[], speak:[]}, selfEst:false, seen:seenQ()}; setItem(pickNext("listen")); sectionStart(); }
// the content of a question (the same sentence or passage must never come back in one check)
const qCore = it => it.core ? norm(it.core) : it.t === "rc" ? norm((it.text || "").slice(0, 60) + "|" + it.q) : norm(it.audio || it.say || it.wrong || it.target || it.text || it.prompt || it.q || "").slice(0, 120);
const qPassage = it => it.t === "rc" ? norm((it.text || "").slice(0, 60)) : it.t === "lc" && it.core ? norm(it.core.split("|")[0]) : "";
function pickNext(sk){
  const used = new Set(T.resp[sk].map(r => r.id)); const est = estimate(T.resp[sk]);
  T.usedCore = T.usedCore || new Set(); T.usedPass = T.usedPass || {};
  const aim = T.resp[sk].length ? est.th + 0.5 : -1;   // start gently (A2/B1), then aim slightly above the estimate
  const pick = allowSeen => { let best = null, bd = 1e9;
    for (const it of BANK){
      if (it.sk !== sk || used.has(it.id) || T.usedCore.has(qCore(it))) continue;   // never the same question or sentence twice in one check
      if (qPassage(it) && (T.usedPass[qPassage(it)] || 0) >= 2) continue;            // at most two questions about one text
      if (!allowSeen && T.seen.has(qKey(it))) continue;                            // nothing from recent checks if possible
      const d = Math.abs(it.b - aim) + Math.random() * 0.45;
      if (d < bd){ bd = d; best = it; }
    }
    return best && bd < 1.6 ? best : allowSeen ? best : null; };
  return pick(false) || pick(true);
}
function setItem(it){
  stopRecog();
  if (it){ T.usedCore = T.usedCore || new Set(); T.usedCore.add(qCore(it)); T.usedPass = T.usedPass || {}; if (qPassage(it)) T.usedPass[qPassage(it)] = (T.usedPass[qPassage(it)] || 0) + 1;
    try { S.seenQ = [...(S.seenQ || []).filter(k => k !== qKey(it)), qKey(it)].slice(-500); save(); } catch(e){} }
  T.cur = it; T.order = it.opts ? shuffle(it.opts.map((_, i) => i)) : null;
  T.sel = null; T.multi = []; T.typed = it.t === "fix" ? it.wrong : ""; T.ct = [];
  T.picked = []; T.pool = it.t === "build" ? shuffle(it.words.map((_, i) => i)) : null;
  T.plays = 0; T.heard = ""; T.self = null; T.speechFail = speechBlocked(); T.listening = false;
  itemClock(it);
  if (it.sk === "speak" && it.prompt && it.t !== "repeat" && it.t !== "aloud"){
    // the question is read, then the microphone opens by itself
    setTimeout(() => { if (!T || T.cur !== it) return; if (!("speechSynthesis" in window) || S.quietQs){ if (!T.speechFail) startRecog(); return; }
      const keep = C; C = {partner:S.partner || "f"}; const lines = [[S.partner || "f", it.prompt]]; C = keep;
      playLines(lines, () => {}, () => { if (T && T.cur === it && !T.listening && !T.speechFail && !T.heard) startRecog(); }); }, 450);
  }
  if (it.sk === "speak" && it.t === "aloud") setTimeout(() => { if (T && T.cur === it && !T.listening && !T.speechFail && !T.heard) startRecog(); }, 6000);
}
const isSpeak = it => it.sk === "speak";
function canGoT(){
  const it = T.cur;
  if (it.t === "lc" || it.t === "rc") return T.sel !== null;
  if (it.t === "dict" || it.t === "free" || it.t === "fix") return T.typed.trim().length > 0;
  if (it.t === "ctest") return T.ct.some(x => x && x.trim());
  if (it.t === "words") return T.multi.length > 0;
  if (it.t === "build") return T.picked.length === it.words.length;
  return !!T.heard || T.self !== null;
}
function scoreItem(it){
  switch (it.t){
    case "lc": case "rc": return {s: T.sel === it.ans ? 1 : 0, ans: it.opts[T.sel]};
    case "dict": { const a = wordsOf(T.typed), b = wordsOf(it.audio); return {s: lcs(a, b) / Math.max(a.length, b.length), ans: T.typed}; }
    case "ctest": {
      const blanks = ctParts(it.text).filter(p => p.miss !== undefined);
      const s = blanks.reduce((a, p, i) => a + (norm(T.ct[i] || "") === norm(p.miss) ? 1 : 0), 0) / blanks.length;
      return {s, ans: blanks.map((p, i) => p.shown + (T.ct[i] || "_")).join(" ")};
    }
    case "words": {
      const hits = T.multi.filter(i => it.real.includes(i)).length, wrong = T.multi.length - hits;
      return {s: Math.max(0, (hits - wrong) / it.real.length), ans: T.multi.map(i => it.opts[i]).join(", ")};
    }
    case "build": {
      const said = T.picked.map(i => it.words[i]).join(" ");
      const s = said === it.target ? 1 : 0.3 * lcs(wordsOf(said), wordsOf(it.target)) / wordsOf(it.target).length;
      return {s, ans: said};
    }
    case "fix": {
      const n = norm(T.typed); let s;
      if (it.answers.some(a => norm(a) === n)) s = 1;
      else if (n === norm(it.wrong)) s = 0;
      else { const a = wordsOf(T.typed), b = wordsOf(it.answers[0]); s = 0.3 * lcs(a, b) / Math.max(a.length, b.length); }
      return {s, ans: T.typed};
    }
    case "free": return {s: scoreFree(T.typed, it), ans: T.typed};
    default: { // speaking
      if (T.heard){
        if (it.t === "describe"){ const w = wordsOf(T.heard); const s = w.length ? 0.7 * Math.min(1, w.length / it.target) + 0.3 * (new Set(w).size / w.length) : 0; return {s, ans: T.heard}; }
        return {s: lcs(wordsOf(T.heard), wordsOf(it.say)) / wordsOf(it.say).length, ans: T.heard};
      }
      T.selfEst = true;
      const map = {yes:0.85, some:0.45, no:0.05};
      const lab = {yes:"sYes", some:"sSome", no:"sNo"}[T.self] + (it.t === "describe" ? "D" : "");
      return {s: map[T.self], ans: "(" + t(lab) + ")"};
    }
  }
}
// ---------- Time limits (every part has a fixed time, like international exams) ----------
// Level check: minutes for each whole section. Skills practice: minutes by skill and band.
// Short timers for each question, like international English exams.
const ITEM_SEC = {lc:40, rc:60, dict:60, ctest:120, words:60, build:45, fix:60, free:180, repeat:30, aloud:30, describe:90};
const LQ_SEC = {A:40, B:45, C:30};          // listening: seconds for each question (2 plays fit inside)
const DICT_SEC = 60;
const PRX_MIN = {listen:{A:0, B:0, C:0}, read:{A:4, B:7, C:10}, write:{A:5, B:8, C:12}, speak:{A:1.5, B:2, C:3}};
const TEST_MIN = Object.fromEntries(SK.map(k => [k, Math.round(BANK.filter(x => x.sk === k).slice(0, 40).reduce((a, x) => a + (ITEM_SEC[x.t] || 60), 0) / Math.max(1, BANK.filter(x => x.sk === k).slice(0, 40).length) * PER_SKILL[k] / 60)]));
let clockTimer = null;
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const warnAt = () => (S.screen === "test" || S.screen === "ll" || (PRX && !PRX.mins)) ? 10000 : 60000;
const clockHTML = (id, end) => `<div class="clockbar ${end - Date.now() <= warnAt() ? "warn" : ""}" id="${id}" role="timer">⏱ <b>${mmss(end - Date.now())}</b> <span class="small">${t("timeLeft")}</span></div>`;
function paintClock(id, end){
  const el = document.getElementById(id); if (!el) return;
  const left = end - Date.now(); el.querySelector("b").textContent = mmss(left);
  if (left <= warnAt()) el.classList.add("warn");
}
function startClock(){
  clearInterval(clockTimer);
  clockTimer = setInterval(() => {
    if (S.screen === "test" && T && T.secEnd){
      paintClock("tclock", T.secEnd);
      if (Date.now() >= T.secEnd) testTimeUp();
    } else if (S.screen === "prx" && PRX && PRX.end){
      paintClock("prxclock", PRX.end);
      if (!PRX.warned && PRX.mins && PRX.end - Date.now() <= 60000){ PRX.warned = true; toast(t("oneMin")); }
      if (Date.now() >= PRX.end) prxTimeUp();
    } else if (S.screen === "ll" && LL && LL.end){
      paintClock("llclock", LL.end);
      if (Date.now() >= LL.end) llTimeUp();
    } else if (!(T && T.secEnd) && !(PRX && PRX.end) && !(LL && LL.end)) { clearInterval(clockTimer); clockTimer = null; }
  }, 1000);
}
function sectionStart(){ startClock(); }
function itemClock(it){ T.secEnd = Date.now() + (ITEM_SEC[it.t] || 60) * 1000; startClock(); }
function testTimeUp(){
  // time for this question is over: keep what was answered, otherwise it counts as not answered
  if (T.listening && recog){ const it = T.cur; T.secEnd = 0; try { recog.stop(); } catch(e){}   // keep the last words
    setTimeout(() => { if (T && T.cur === it){ T.late = (T.late || 0) + 1; testNext(!canGoT()); } }, 900); return; }
  stopRecog(); T.secEnd = 0;
  T.late = (T.late || 0) + 1;
  toast(t("timeUpQ"));
  testNext(!canGoT());
}
function prxAutoRec(){
  if (!PRX || PRX.sstage === "rec") return;
  PRX.sstage = "rec"; PRX.finals = []; PRX.conf = []; PRX.startAt = Date.now();
  try { speechSynthesis.cancel(); } catch(e){}
  if (!PRX.typed) prxListen();
  PRX.end = Date.now() + PRX.ansSec * 1000; PRX.warned = false; startClock(); render();
}
function prxSendSpeech(){   // stop listening, wait a moment for the last words, then mark
  if (!PRX || PRX.sending) return; PRX.sending = true; PRX.end = 0;
  const el = document.getElementById("prxtext"); if (el) PRX.text = el.value;
  const wait = !PRX.typed && prxRec ? 800 : 0; prxStopRec();
  setTimeout(() => { if (PRX && S.screen === "prx") prxFinish(); }, wait);
}
function prxTimeUp(){
  if (PRX.skill === "speak" && PRX.set.kind !== "inter"){
    if (PRX.sstage === "prep"){ prxAutoRec(); return; }
    PRX.timeUp = true; toast(t("timeUp")); prxSendSpeech(); return;
  }
  if (PRX.skill === "speak" && PRX.set.kind === "inter"){ PRX.end = 0; if (PRX.stage === "answer"){ toast(t("timeUpQ")); prxInterNext(); } return; }
  if (PRX.skill === "listen"){
    if (PRX.i >= PRX.set.qs.length){ const d = document.getElementById("prxdict"); PRX.dictText = d ? d.value : ""; PRX.end = 0; PRX.late++; toast(t("timeUpQ")); prxFinish(); return; }
    if (PRX.stage === "qs" && !PRX.fb) prxAutoCheck();
    return;
  }
  const a = document.getElementById("prxtext"); if (a) PRX.text = a.value;
  const d = document.getElementById("prxdict"); if (d) PRX.dictText = d.value;
  if (PRX.skill === "read" || PRX.skill === "listen"){ if (PRX.sel !== null && !PRX.fb) PRX.answers[PRX.i] = PRX.sel; }
  prxStopRec(); PRX.end = 0; PRX.timeUp = true; toast(t("timeUp"));
  prxFinish();
}
function testNext(noAnswer){
  const it = T.cur, sk = SK[T.si];
  let r = noAnswer ? {s:0, ans:"(" + t("noTime") + ")"} : scoreItem(it);
  if (!(r.s >= 0)) r = {s:0, ans:r.ans};
  T.resp[sk].push({id:it.id, b:it.b, s:Math.max(0, Math.min(1, r.s)), ans:r.ans});
  T.done++;
  if (T.resp[sk].length >= PER_SKILL[sk]){
    T.si++;
    if (T.si >= SK.length){ T.secEnd = 0; finishTest(); return; }
    sectionStart();
  }
  setItem(pickNext(SK[T.si])); render(); window.scrollTo(0, 0);
}
function finishTest(){
  stopRecog();
  try { S.seenQ = [...(S.seenQ || []), ...SK.flatMap(sk => T.resp[sk].map(r => BANK[r.id] ? qKey(BANK[r.id]) : ""))].filter(Boolean).slice(-400); } catch(e){}
  const results = {}, detail = {}, review = [];
  for (const sk of SK){
    const resp = T.resp[sk]; const e = estimate(resp);
    results[sk] = pctOf(e.th - 0.15 * (e.sd || 0));   // careful estimate: a little below the middle when the test is unsure
    const byTag = {};
    resp.forEach(r => { const g = BANK[r.id].tag; (byTag[g] = byTag[g] || []).push(r.s); });
    const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
    const strong = Object.keys(byTag).filter(g => avg(byTag[g]) >= 0.7);
    const focus = Object.keys(byTag).filter(g => avg(byTag[g]) < 0.7).sort((a, b) => avg(byTag[a]) - avg(byTag[b]));
    detail[sk] = {lo:pctOf(e.th - e.sd), hi:pctOf(e.th + e.sd), focus, strong, self: sk === "speak" && T.selfEst};
    resp.forEach(r => review.push({id:r.id, s:Math.round(r.s * 100) / 100, ans:r.ans, it:BANK[r.id] && BANK[r.id].gen ? BANK[r.id] : undefined}));
  }
  S.results = results; S.detail = detail; S.review = review; T = null;
  go("results");
}
function qText(it){
  switch (it.t){
    case "lc": return "🔊 “" + it.audio + "” — " + it.q;
    case "dict": return "🔊 “" + it.audio + "”";
    case "rc": return it.q;
    case "ctest": return ctParts(it.text).map(p => p.txt !== undefined ? p.txt : p.shown + "…").join("");
    case "words": return it.opts.join(" · ");
    case "build": return it.words.join(" / ");
    case "fix": return it.wrong;
    case "free": case "describe": return it.prompt;
    default: return it.say;
  }
}
function correctText(it){
  switch (it.t){
    case "lc": case "rc": return it.opts[it.ans];
    case "dict": return it.audio;
    case "ctest": return ctParts(it.text).map(p => p.txt !== undefined ? p.txt : p.shown + p.miss).join("");
    case "words": return it.real.map(i => it.opts[i]).join(", ");
    case "build": return it.target;
    case "fix": return it.answers[0];
    case "free": case "describe": return it.model;
    default: return it.say;
  }
}
function planText(){
  const r = scores(); const sorted = SK.slice().sort((a, b) => r[a] - r[b]);
  const weak = sorted[0], best = sorted[sorted.length - 1], lvl = levelOf(overall());
  if (r[best] - r[weak] < 6) return t("balanced", {lvl});
  return t("planTxt", {best:t(best).toLowerCase(), weak:t(weak).toLowerCase(), lvl});
}

function speakTestUI(it){
  let h = "";
  if (it.t === "repeat") h += `<button class="btn play" data-a="play" data-v="${esc(it.say)}">🔊 ${t("play")}</button><p class="muted small center">${t("noText")}</p>`;
  else if (it.t === "aloud") h += `<div class="passage center" style="font-size:22px">${esc(it.say)}</div>`;
  else h += `<p class="q">${esc(it.prompt)} ${hearBtn("hearTestQ")}</p><p class="muted small">${t("speakLong",{n:Math.round(it.target * 0.6)})}</p>`;
  if (!T.speechFail){
    h += `<button class="rec ${T.listening?"live":""}" data-a="recT" aria-label="${t("record")}">${T.listening?"⏹":"🎙️"}</button>
      <p class="center muted small">${T.listening ? t("listeningNow") : t("record")}</p>`;
    if (T.heard) h += `<div class="card"><p class="muted small">${t("heard")}</p><p>${esc(T.heard)}</p></div>`;
  } else {
    const d = it.t === "describe" ? "D" : "";
    if (it.t !== "repeat" && it.t !== "aloud") h += `<p class="note small">${micHelp() || t("micNo")} ${t("kbMic")}</p>
      <textarea data-in="heard" placeholder="${t("typeHere")}" autocorrect="off" spellcheck="false">${esc(T.heard)}</textarea><p class="muted small center">${t("orRate")}</p>`;
    else h += `<p class="note">${micHelp() || t("micNo")}</p>`;
    h += `<p class="q">${t(d ? "howMuch" : "didAll")}</p>
      <div class="opts">${[["yes","sYes"],["some","sSome"],["no","sNo"]].map(o=>`<button class="opt ${T.self===o[0]?"on":""}" data-a="self" data-v="${o[0]}">${t(o[1] + d)}</button>`).join("")}</div>`;
  }
  return h;
}

// ---------- Lesson: A1 Unit 1, Greetings ----------
const LESSON = [
  {kind:"choice",instr:"i_listen",audio:"Good morning.",opts:["☀️ Good morning","🌙 Good night","🙏 Thank you"],ans:0},
  {kind:"choice",instr:"meaning",text:"Murakoze",opts:["Hello","Thank you","Sorry"],ans:1},
  {kind:"order",instr:"order",words:["name","My","Amani.","is"],target:"My name is Amani."},
  {kind:"choice",instr:"gap",text:"Nice to ____ you.",opts:["meet","eat","sit"],ans:0},
  {kind:"speak",instr:"sayIt",say:"Hello, my name is {name}."}
];
let Ls = null; // lesson state
function newLesson(){ Ls = {i:0, tries:0, sel:null, picked:[], pool:null, self:null, fb:null}; Rec.reset(); prepAct(); }
function prepAct(){ const a = LESSON[Ls.i]; Ls.sel = null; Ls.picked = []; Ls.self = null; Ls.fb = null; Ls.tries = 0; Ls.pool = a.kind === "order" ? shuffle(a.words.map((w,i)=>i)) : null; Rec.reset(); }
function lessonCheck(){
  const a = LESSON[Ls.i]; let ok;
  if (a.kind === "choice") ok = Ls.sel === a.ans;
  else if (a.kind === "order") ok = Ls.picked.map(i=>a.words[i]).join(" ") === a.target;
  else ok = Ls.self === "yes" || Ls.self === "some";
  if (ok) Ls.fb = "good"; else { Ls.tries++; Ls.fb = Ls.tries >= 2 ? "reveal" : "almost"; }
  render();
}
function lessonAnswerText(a){
  if (a.kind === "choice") return a.opts[a.ans];
  if (a.kind === "order") return a.target;
  return a.say.replace("{name}", S.profile ? S.profile.name : "Amani");
}
function lessonNext(){
  Ls.i++;
  if (Ls.i >= LESSON.length){
    const r = Object.assign({listen:0,read:0,write:0,speak:0}, S.results || {});
    SK.forEach(k => r[k] = Math.min(100, r[k] + 2));
    S.results = r; S.lessons = (S.lessons||0) + 1; Ls = null; earn(10); go("done"); return;
  }
  prepAct(); render(); window.scrollTo(0,0);
}

// ---------- Conversation partner (guided, offline) ----------
// Branching conversations that work on every phone. The real app adds an
// on-device AI pack and Hub/online models for open conversation (FR 12.10-12.11).
const CONVOS = [
  {id:"any", lv:"A1", icon:"✨", who:"", face:"",
    title:["Talk about anything","Ganira ku kintu icyo ari cyo cyose"], role:["You choose the topic. {who} wants to hear all about it.","Ni wowe uhitamo ingingo. {who} arashaka kumva byose kuri yo."],
    words:[["passionate","loving something very much"],["experience","something that happened to you"],["recommend","to say something is good to try"],["inspire","to make someone want to do something"]],
    steps:[
      {say:"Hi {uname}! I'm {who}. Let's talk about {topic}! Why did you choose this topic?", slot:/\S+\s+\S+/, hint:["Try: I chose it because ...","Gerageza: I chose it because ... (Nayihisemo kubera ...)"]},
      {say:"Interesting! What do you like most about {topic}?", slot:/\S+\s+\S+/, hint:["Try: What I like most is ...","Gerageza: What I like most is ..."]},
      {say:"When did you first become interested in {topic}?", slot:/\S+\s+\S+/, hint:["Try: I became interested when I was ...","Gerageza: I became interested when ..."]},
      {say:"Can you tell me about a special moment connected to {topic}?", slot:/\S+\s+\S+/, hint:["Try: One day, I ...","Gerageza: One day, I ... (Umunsi umwe, ...)"]},
      {say:"Wow. How did you feel at that moment?", slot:/\S+\s+\S+/, hint:["Try: I felt ... because ...","Gerageza: I felt ... because ..."]},
      {say:"Do your friends or family like {topic} too?", slot:/\S+\s+\S+/, hint:["Try: My friend ... likes it too, but ...","Gerageza: My friend ... likes it too."]},
      {say:"What would you like to learn or try next about {topic}?", slot:/\S+\s+\S+/, hint:["Try: Next, I would like to ...","Gerageza: Next, I would like to ..."]},
      {say:"If you could give one piece of advice about {topic}, what would it be?", slot:/\S+\s+\S+/, hint:["Try: My advice is to ... because ...","Gerageza: My advice is to ..."]},
      {say:"Thank you, {uname}! I really enjoyed talking about {topic} with you. See you next time!", end:true}
    ]},
  {id:"meet", lv:"A1", icon:"👋", who:"Ana", face:"👧🏾",
    title:["Meeting someone new","Kumenyana n'umuntu mushya"], role:["Ana is a new student at your school.","Ana ni umunyeshuri mushya ku ishuri ryawe."],
    words:[["hobby","something you enjoy doing in your free time"],["favourite","the one you like the most"],["subject","a lesson at school, like maths"],["weekend","Saturday and Sunday"]],
    steps:[
      {say:"Hi! I'm Ana. I'm new at this school. What's your name?", slot:/\b(name is|i am|i'm|call me)\b/i, hint:["Try: My name is ...","Gerageza: My name is ... (Nitwa ...)"]},
      {say:"Nice to meet you, {uname}! Where are you from?", slot:/\b(from|live|born|come)\b/i, hint:["Try: I am from ... / I live in ...","Gerageza: I am from ... (Nkomoka ...)"]},
      {say:"That's interesting. How old are you?", slot:/\b(\d+|years|old)\b/i, hint:["Try: I am ... years old.","Gerageza: I am ... years old. (Mfite imyaka ...)"]},
      {say:"What do you like to do in your free time?", slot:/\b(like|love|enjoy|play|read|sing|watch|listen)\b/i, hint:["Try: I like playing football because ...","Gerageza: I like ... because ... (Nkunda ... kubera ...)"],
        branches:[{re:/football|soccer|sport|basketball|volleyball/i, say:"Haha, football is great! Do you play with your friends?"},{re:/music|sing|song|dance/i, say:"Oh, I love music too! What kind of music do you like?"},{re:/read|book|stor/i, say:"Reading is a good habit! What do you like to read?"}]},
      {say:"What food do you like?", slot:/\b(like|love|food|rice|beans|meat|fish|banana|potato|cassava|ugali)\b/i, hint:["Try: I like rice and beans.","Gerageza: I like ... (Nkunda ...)"]},
      {say:"What is your favourite subject at school?", slot:/\b(math|english|science|biology|history|geography|physics|chemistry|french|kinyarwanda|subject|computer)\b/i, hint:["Try: My favourite subject is ... because ...","Gerageza: My favourite subject is ..."]},
      {say:"Can you tell me about your family?", slot:/\b(mother|father|brother|sister|family|parents|mum|dad|grand)/i, hint:["Try: I live with my mother and two brothers.","Gerageza: I live with my ... (Mbana na ...)"]},
      {say:"What do you usually do at the weekend?", slot:/\b(usually|weekend|saturday|sunday|church|play|help|visit|go)\b/i, hint:["Try: At the weekend, I usually ...","Gerageza: At the weekend, I usually ..."]},
      {say:"Why do you want to learn English?", slot:/\bbecause\b|\b(want|need|job|school|university|study|speak|travel)\b/i, hint:["Try: I want to learn English because ...","Gerageza: I want to learn English because ..."]},
      {say:"Thank you, {uname}! It was really nice to talk with you. See you tomorrow!", end:true}
    ]},
  {id:"clinic", lv:"A2", icon:"🏥", who:"Nurse Claire", face:"👩🏾‍⚕️",
    title:["Visiting the clinic","Kujya kwa muganga"], role:["You feel ill. Talk to the nurse at the camp clinic.","Urumva urwaye. Ganira n'umuforomo ku ivuriro."],
    words:[["symptom","a sign that you are ill, like a fever"],["allergic","when your body reacts badly to something"],["medicine","something you take to get better"],["prescription","a doctor's note that lets you get medicine"],["appointment","a fixed time to see the doctor"]],
    steps:[
      {say:"Good morning. Welcome to the clinic. How can I help you today?", slot:/\b(pain|hurt|sick|ill|fever|cough|headache|stomach|tired|not feel|feel bad|cold|flu)/i, hint:["Try: I have a headache and I feel tired.","Gerageza: I have a headache. (Ndababara umutwe.)"]},
      {say:"I'm sorry to hear that. When did it start?", slot:/\b(yesterday|days?|week|morning|night|ago|since|for|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, hint:["Try: It started two days ago.","Gerageza: It started two days ago. (Byatangiye mu minsi ibiri ishize.)"]},
      {say:"Do you have any other symptoms, like a fever or a cough?", slot:/\b(yes|no|fever|cough|also|and|vomit|pain|cold)\b/i, hint:["Try: Yes, I also have a fever. / No, I don't.","Gerageza: Yes, I also have a fever."]},
      {say:"Have you taken any medicine for it?", slot:/\b(yes|no|took|taken|paracetamol|medicine|tablet|nothing)\b/i, hint:["Try: Yes, I took paracetamol yesterday.","Gerageza: Yes, I took ... / No, I haven't."]},
      {say:"Are you allergic to any medicine?", slot:/\b(yes|no|not|allergic|penicillin|don't know)\b/i, hint:["Try: No, I'm not allergic to any medicine.","Gerageza: No, I'm not allergic."]},
      {say:"Have you been eating and drinking normally?", slot:/\b(yes|no|not|eat|drink|water|food|hungry)\b/i, hint:["Try: Not really. I don't feel hungry.","Gerageza: Not really. I don't feel hungry."]},
      {say:"How is this affecting your daily life, for example school or work?", slot:/\b(school|work|study|can't|cannot|sleep|class|tired|difficult)\b/i, hint:["Try: I can't concentrate at school because ...","Gerageza: I can't go to school because ..."]},
      {say:"Is anyone else at home sick?", slot:/\b(yes|no|brother|sister|mother|father|nobody|no one|child)\b/i, hint:["Try: No, everyone else is fine.","Gerageza: No, everyone else is fine."]},
      {say:"Okay. The doctor will see you soon. Please drink plenty of water and rest. Do you have any questions for me?", slot:/\?|\b(how|when|what|can|should|no|thank)\b/i, hint:["Try: When should I come back?","Gerageza: When should I come back?"]},
      {say:"You're welcome. Please wait here, the doctor will call your name. Get well soon!", end:true}
    ]},
  {id:"interview", lv:"B1", icon:"🎓", who:"Mr Kamau", face:"👨🏾‍💼",
    title:["Scholarship interview","Ikiganiro cyo gusaba buruse"], role:["You are at an interview for a university scholarship.","Uri mu kiganiro cyo gusaba buruse ya kaminuza."],
    words:[["challenge","a difficult situation that tests you"],["community","the people who live around you"],["strength","something you are good at"],["contribute","to give your help or ideas"],["achieve","to succeed in doing something"]],
    steps:[
      {say:"Good afternoon, and thank you for coming. Could you briefly introduce yourself?", slot:/\b(name|i am|i'm|from|student|years)\b/i, hint:["Try: My name is ..., I'm ... years old and I finished secondary school in ...","Gerageza: My name is ..., I finished secondary school in ..."]},
      {say:"What would you like to study, and why did you choose this subject?", slot:/\bbecause\b|\b(want|study|interested|passion|help)\b/i, hint:["Try: I would like to study ... because ...","Gerageza: I would like to study ... because ..."]},
      {say:"Why should we choose you for this scholarship?", slot:/\b(hard|work|because|motivated|grades|results|commit|deserve|help)\b/i, hint:["Try: You should choose me because I am hard-working and ...","Gerageza: You should choose me because ..."]},
      {say:"Tell me about a challenge you have faced and how you dealt with it.", slot:/\b(when|challenge|difficult|problem|but|so|learned|overcame|managed)\b/i, hint:["Try: When I ..., it was difficult, but I ... so ...","Gerageza: When I ..., it was difficult, but I ..."]},
      {say:"How will this scholarship help you and your community?", slot:/\b(community|people|help|camp|family|return|teach|support)\b/i, hint:["Try: It will help me ..., and I will return to help my community by ...","Gerageza: It will help me ... and my community by ..."]},
      {say:"What are your plans after you finish your studies?", slot:/\b(plan|want|will|would|hope|work|become|start)\b/i, hint:["Try: After my studies, I hope to work as ...","Gerageza: After my studies, I hope to ..."]},
      {say:"What do you think is your greatest strength?", slot:/\b(strength|good at|patient|hard|organis|organiz|leader|creative|honest)\b/i, hint:["Try: My greatest strength is ... For example, ...","Gerageza: My greatest strength is ..."]},
      {say:"And what is one weakness you are working on?", slot:/\b(weakness|sometimes|working on|improve|try|learn)\b/i, hint:["Try: Sometimes I ..., so I am working on ...","Gerageza: Sometimes I ..., so I am working on ..."]},
      {say:"Thank you. Do you have any questions for us?", slot:/\?|\b(how|when|what|will|can|no|thank)\b/i, hint:["Try: When will I hear about the result?","Gerageza: When will I hear about the result?"]},
      {say:"Thank you very much for your time. We will contact you within two weeks. Good luck!", end:true}
    ]},
  {id:"date", adult:true, lv:"A2", icon:"☕", who:"", face:"",
    title:["Asking someone out (18+)","Gusaba umuntu ko musohokana (18+)"], role:["You meet {who} again after an event at the youth centre. Get to know each other and invite them for tea, politely.","Wongeye guhura na {who} nyuma y'igikorwa ku kigo cy'urubyiruko. Mumenyane kandi umutumire icyayi, mu kinyabupfura."],
    words:[["get to know someone","to learn more about a person"],["free","not busy, available"],["I'd love to","yes, happily"],["maybe another time","a polite way to say no"],["looking forward to it","happy about something that will happen"]],
    steps:[
      {say:"Hi! I think we met at the youth centre event last week. I'm {who}. How are you?", slot:/\b(fine|good|great|well|ok|okay|i'm|i am|hello|hi)\b/i, hint:["Try: Hi {who}! I'm fine, thanks. And you?","Gerageza: Hi {who}! I'm fine, thanks. And you?"]},
      {say:"I'm good, thanks. What did you think of the event?", slot:/\b(liked|enjoyed|good|great|interesting|fun|boring|nice|loved)\b/i, hint:["Try: I really enjoyed it, especially the music.","Gerageza: I really enjoyed it, especially ..."]},
      {say:"Me too! What do you like to do in your free time?", slot:/\b(like|love|enjoy|play|read|sing|watch|listen|cook|dance)\b/i, hint:["Try: I like ... because ...","Gerageza: I like ... because ..."]},
      {say:"That's nice. What kind of music do you enjoy?", slot:/\b(music|songs?|gospel|afrobeat|r&b|hip hop|rap|traditional|reggae|like|love)\b/i, hint:["Try: I love gospel and afrobeat music.","Gerageza: I love ... music."]},
      {say:"Where do you like to spend time with friends?", slot:/\b(centre|center|field|church|market|cafe|café|home|town|garden|hill)\b|\b(at|in|near)\b/i, hint:["Try: I like to meet my friends at ...","Gerageza: I like to meet my friends at ..."]},
      {say:"It's really nice talking with you. Would you like to have tea together sometime?", slot:/\b(yes|sure|love to|like to|okay|ok|no|sorry|maybe|another time|thank)\b/i, hint:["Try: I'd love to! / Thank you, but maybe another time.","Gerageza: I'd love to! / Thank you, but maybe another time."],
        branches:[{re:/\b(no|sorry|not interested|another time|can't|cannot|busy)\b/i, say:"No problem at all, thank you for being honest. It was nice talking with you! Shall we practise one more question? When are you usually free?"}]},
      {say:"Great! When are you free?", slot:/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|weekend|morning|afternoon|evening|free|o'?clock|pm|am)\b/i, hint:["Try: I'm free on Saturday afternoon.","Gerageza: I'm free on ..."]},
      {say:"Where would you like to meet?", slot:/\b(at|in|near|cafe|café|centre|center|market|restaurant)\b/i, hint:["Try: How about the café near the market?","Gerageza: How about ...?"]},
      {say:"Perfect. I'm looking forward to it. Thank you for the lovely chat, {uname}!", end:true}
    ]}
];
// Open conversations: a free AI model on the camp's SautiLearn Hub answers what the learner really says.
// Openings must match hub/sautilearn_hub.py SCENARIOS.
const AI_GOAL = 8;
const TOPICS = [["music","🎵"],["football","⚽"],["food","🍲"],["family","👨‍👩‍👧"],["friendship","🤝"],["my dreams","🌟"],["school","📚"],["faith","🙏"],["movies","🎬"],["fashion","👗"],["technology","💻"],["business","💼"],["health","🩺"],["travel","✈️"],["Rwanda","🇷🇼"],["nature","🌳"]];
const AI_CONVOS = [
  {id:"ai-free", ai:"free", lv:"A1", icon:"☀️", who:"Amani", face:"🧑🏾",
    title:["Chat about anything","Ganira ku kintu cyose"], role:["Amani is a friendly tutor. Talk about your day, hobbies, food, music or dreams.","Amani ni umwarimu w'inshuti. Muganire ku munsi wawe, ibyo ukunda, ibiryo, umuziki cyangwa inzozi."],
    words:[], steps:[{say:"Hi! I'm Amani. It's nice to talk with you. How is your day going?"}]},
  {id:"ai-market", ai:"market", lv:"A1", icon:"🥑", who:"Mama Uwase", face:"👩🏾",
    title:["At the market","Ku isoko"], role:["Buy fruit and vegetables. Ask prices and bargain politely.","Gura imbuto n'imboga. Baza ibiciro kandi uciririkanye mu kinyabupfura."],
    words:[], steps:[{say:"Good morning! Welcome to my stall. I have fresh tomatoes, bananas and avocados today. What would you like?"}]},
  {id:"ai-opinion", ai:"opinion", lv:"B1", icon:"🗣️", who:"Mr Habimana", face:"👨🏾‍🏫",
    title:["Debate club","Ihuriro ry'impaka"], role:["Give your opinion with reasons and examples.","Tanga igitekerezo cyawe n'impamvu n'ingero."],
    words:[], steps:[{say:"Hello, welcome to debate club! Let's start with an easy question. Do you think students should be allowed to use phones at school? Why?"}]},
  {id:"ai-date", ai:"date", adult:true, lv:"A2", icon:"☕", who:"", face:"",
    title:["Social life and dating (18+)","Ubuzima busanzwe n'urukundo (18+)"], role:["Practise friendly, respectful conversation: getting to know someone, inviting them out, saying yes or no politely.","Itoze ikiganiro cy'ubucuti n'icyubahiro: kumenyana, gutumira umuntu, kwemera cyangwa guhakana mu kinyabupfura."],
    words:[], steps:[{say:"Hi! I'm {who}. I think we met at the youth centre event. It's nice to see you again! How has your week been?"}]}
];
let HUB = {checked:false, ok:false, ai:false};
async function checkHub(){
  // the public website never has a Hub behind it: don't spend people's data asking
  if (!/^https?:$/.test(location.protocol) || /(^|\.)gabrielmugisha\.tech$|github\.io$/i.test(location.hostname)) { HUB = {checked:true, ok:false, ai:false}; return HUB; }
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 3000);
    const r = await fetch("/api/status", {cache:"no-store", signal:ctl.signal}); clearTimeout(tm);
    const s = await r.json();
    HUB = {checked:true, ok:s.app === "sautilearn-hub", ai:s.app === "sautilearn-hub" && !!s.ai, voices:s.app === "sautilearn-hub" && !!s.voices};
  } catch(e){ HUB = {checked:true, ok:false, ai:false}; }
  return HUB;
}
async function hubPost(path, body, ms){
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(path, {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body), signal:ctl.signal});
    if (!r.ok) throw new Error(r.status === 503 || r.status === 429 ? "busy" : "down");
    return await r.json();
  } finally { clearTimeout(tm); }
}
const APP_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs>
  <linearGradient id="bgi" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#16B3A3"/><stop offset=".55" stop-color="#0F766E"/><stop offset="1" stop-color="#0A4A63"/>
  </linearGradient>
  <radialGradient id="glowi" cx=".22" cy=".12" r=".75">
    <stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="suni" cx=".4" cy=".35" r=".7">
    <stop offset="0" stop-color="#FFF1A6"/><stop offset=".5" stop-color="#FAD201"/><stop offset="1" stop-color="#F5A800"/>
  </radialGradient>
  <filter id="shi" x="-20%" y="-20%" width="140%" height="150%">
    <feDropShadow dx="0" dy="12" stdDeviation="14" flood-color="#032B33" flood-opacity=".32"/>
  </filter>
</defs><rect width="512" height="512" rx="116" fill="url(#bgi)"/><rect width="512" height="512" rx="116" fill="url(#glowi)"/><g stroke="#FAD201" stroke-width="13" stroke-linecap="round" opacity="0.95"><line x1="361.8" y1="77.1" x2="358.0" y2="55.4"/><line x1="394.5" y1="79.1" x2="400.9" y2="58.0"/><line x1="422.6" y1="95.6" x2="437.9" y2="79.8"/><line x1="440.2" y1="123.2" x2="461.0" y2="116.0"/><line x1="443.3" y1="155.7" x2="465.1" y2="158.8"/><line x1="431.3" y1="186.2" x2="449.4" y2="198.8"/><line x1="406.9" y1="207.8" x2="417.2" y2="227.2"/><line x1="375.2" y1="216.0" x2="375.6" y2="238.0"/><line x1="343.3" y1="208.9" x2="333.7" y2="228.7"/></g><circle cx="374" cy="146" r="54" fill="url(#suni)"/><path d="M164 158 H340 A72 72 0 0 1 412 230 V312 A72 72 0 0 1 340 384 H214 L134 436 Q124 442 127 430 L146 374 A72 72 0 0 1 92 312 V230 A72 72 0 0 1 164 158 Z" fill="#fff" filter="url(#shi)"/><rect x="147" y="251" width="36" height="40" rx="18" fill="#00A1DE"/><rect x="205" y="233" width="36" height="76" rx="18" fill="#12A99B"/><rect x="263" y="215" width="36" height="112" rx="18" fill="#2DB563"/><rect x="321" y="197" width="36" height="148" rx="18" fill="#F5A800"/></svg>`;
const LEVELS = ["A1","A2","B1","B2","C1","C2"];

const myLevel = () => S.results ? levelOf(overall()) : "A1";
const MIN_WORDS = {A1:3, A2:5, B1:9, B2:13, C1:15, C2:17};
const FOLLOW = {
  A1:["Can you tell me a little more?","Oh, nice! Can you say more?"],
  A2:["Can you tell me a little more about that?","I see. Can you explain a bit more?"],
  B1:["Could you give me an example?","That's interesting. Could you tell me more about why?"]
};
FOLLOW.B2 = FOLLOW.C1 = FOLLOW.C2 = FOLLOW.B1;
const UNSAFE = /\b(kill|stupid|idiot|hate you|shut up|sex|sexy|porn|naked|drugs?|gun|fuck|shit|bitch)\b/i;
const DISTRESS = /\b(kill myself|suicide|want to die|end my life|hurt myself|self[- ]harm|someone hurt me|abuse[sd]?|rape[sd]?)\b/i;
const CARE_REPLY = "I'm really sorry you feel this way. You matter. Please talk to someone you trust today, like a teacher, a camp social worker or a health worker. They can help you. We can stop now, or keep talking about something calm if you like.";
const PRIVATE = /(\+?\d[\d\s-]{7,}\d)|@\w+\.\w+|\b(my address is|my number is|password)\b/i;
const CONNECT_WORDS = /\b(because|so|but|however|although|then|also|and then|for example|when|if|after|before)\b/gi;

// Common mistakes of learners (detected offline, explained in both languages)
const THIRD = {have:"has", do:"does", go:"goes", study:"studies", watch:"watches", try:"tries"};
const third = v => THIRD[v.toLowerCase()] || v + "s";
const BASE = {went:"go", ate:"eat", came:"come", took:"take", saw:"see", had:"have", gave:"give", did:"do", bought:"buy", made:"make", got:"get"};
const PAST = {go:"went", eat:"ate", come:"came", see:"saw", have:"had", take:"took", play:"played", study:"studied", visit:"visited", help:"helped", watch:"watched"};
const UNS = {helps:"help", likes:"like", wants:"want", goes:"go", has:"have", plays:"play", lives:"live", works:"work", needs:"need", knows:"know", loves:"love", says:"say", makes:"make", comes:"come", thinks:"think", speaks:"speak", does:"do", studies:"study", eats:"eat", tries:"try"};
const ING = {learning:"learn", making:"make", coming:"come", studying:"study", playing:"play", going:"go", speaking:"speak", writing:"write", reading:"read", helping:"help", working:"work", meeting:"meet", getting:"get", having:"have", taking:"take", running:"run", swimming:"swim", living:"live", using:"use", practising:"practise", practicing:"practice", improving:"improve", visiting:"visit", finding:"find", starting:"start", becoming:"become", buying:"buy", teaching:"teach", travelling:"travel"};
const PLURAL = {friend:"friends", book:"books", student:"students", thing:"things", day:"days", year:"years", problem:"problems", child:"children", person:"people", language:"languages", word:"words", teacher:"teachers", country:"countries", family:"families", girl:"girls", boy:"boys", place:"places", question:"questions"};
const ERR_RULES = [
  {re:/\bi have (\d+|\w+) years( old)?\b/i, fix:m => `I am ${m[1]} years old`, why:["Use 'am' for age: I am 19 years old.","Ku myaka koresha 'am': I am 19 years old."]},
  {re:/(?<!\b(?:does|do|did|can|could|will|would|should|must|may|might|to|let|make|help|can't|cannot|won't|couldn't|wouldn't|shouldn't|didn't|doesn't|don't|is|was|are|were|say|says|said|tell|told|make|made|eat|ate|see|saw|take|took|give|gave|put|keep|find|found|want|need|have|had|get|got|bring|buy|bought|read|write|wrote|watch|use|try|call|play|cook|sell|sold|leave|show|know|feel|think)\s)\b(he|she|it|my (?:mother|father|sister|brother|friend|teacher|aunt|uncle|cousin)|(?:the|my) (?:teacher|doctor|nurse|boy|girl|child)) (have|do|go|like|want|live|study|play|work|need|help|know|love|eat|say|make|come|think|speak|teach|walk|cook|sing|read|write|watch|give|take|get|feel|try|carry|wash)\b(?! me to)/i, fix:m => `${m[1]} ${third(m[2])}`, why:["After he, she or it, add -s to the verb: she has, he likes.","Nyuma ya he, she cyangwa it, ongeraho -s ku nshinga: she has, he likes."]},
  {re:/\b(they|we|you|i|people|my friends|friends|my parents|children|students) (helps|likes|wants|goes|has|plays|lives|works|needs|knows|loves|says|makes|comes|thinks|speaks|does|studies|eats|tries)\b/i, fix:m => `${m[1]} ${UNS[m[2].toLowerCase()]}`, why:["No -s after I, you, we, they or plural words: they help.","Nta -s nyuma ya I, you, we, they cyangwa amagambo y'ubwinshi: they help."]},
  {re:/\b(want|wants|wanted|need|needs|like|likes|would like|try|tries|plan|plans|hope|hopes|going|have|has|decided|started) to (learning|making|coming|studying|playing|going|speaking|writing|reading|helping|working|meeting|getting|having|taking|running|swimming|living|using|practising|practicing|improving|visiting|finding|starting|becoming|buying|teaching|travelling)\b/i, fix:m => `${m[1]} to ${ING[m[2].toLowerCase()]}`, why:["After 'to', use the base verb: want to learn.","Nyuma ya 'to', koresha inshinga y'ibanze: want to learn."]},
  {re:/\b(many|several|two|three|four|five|a lot of|lots of) (friend|book|student|thing|day|year|problem|child|person|language|word|teacher|country|family|girl|boy|place|question)\b(?!s)/i, fix:m => `${m[1]} ${PLURAL[m[2].toLowerCase()]}`, why:["After many, two, a lot of…, use the plural: many friends.","Nyuma ya many, two, a lot of…, koresha ubwinshi: many friends."]},
  {re:/\b(my|the|our) (friend|brother|sister|mother|father|teacher|cousin|neighbou?r) (he|she) /i, fix:m => `${m[1]} ${m[2]} `, why:["Don't repeat the subject: 'My friend goes', not 'My friend he goes'.","Ntusubiremo uwakoze igikorwa: 'My friend goes', ntuvuge 'My friend he goes'."]},
  {re:/\bi am agree\b/i, fix:() => "I agree", why:["Say 'I agree', not 'I am agree'.","Vuga 'I agree', ntuvuge 'I am agree'."]},
  {re:/\b(didn't|did not) (went|ate|came|took|saw|had|gave|did|bought|made|got)\b/i, fix:m => `${m[1]} ${BASE[m[2].toLowerCase()]}`, why:["After 'didn't', use the base verb: didn't go.","Nyuma ya 'didn't', koresha inshinga y'ibanze: didn't go."]},
  {re:/\bsince (one|two|three|four|five|six|\d+|a few|many) (days?|weeks?|months?|years?)\b/i, fix:m => `for ${m[1]} ${m[2]}`, why:["Use 'for' with a length of time: for two days. Use 'since' with a start point: since Monday.","Koresha 'for' ku gihe kimaze: for two days. Koresha 'since' ku gihe byatangiriye: since Monday."]},
  {re:/\bmore (better|bigger|easier|harder|smaller|faster)\b/i, fix:m => m[1], why:["Don't use 'more' with -er words: better, bigger.","Ntukoreshe 'more' hamwe n'amagambo arangira na -er: better."]},
  {re:/\bpeople is\b/i, fix:m => keepCase(m[0], "people are"), why:["'People' is plural: people are.","'People' ni ubwinshi: people are."]},
  {re:/\bexplain me (the \w+|it|this|that|how|what|why)\b/i, fix:m => /^(how|what|why)$/i.test(m[1]) ? `explain to me ${m[1]}` : `explain ${m[1]} to me`, why:["Say 'explain it to me' or 'explain to me how…', not 'explain me'.","Vuga 'explain it to me' cyangwa 'explain to me how…', ntuvuge 'explain me'."]},
  {re:/\bexplain me\b/i, fix:() => "explain to me", why:["Say 'explain to me'.","Vuga 'explain to me'."]},
  {re:/\bi (is|are)\b/i, fix:() => "I am", why:["With 'I', use 'am': I am.","Hamwe na 'I', koresha 'am': I am."]},
  {re:/\ba (hour|apple|orange|idea|exam|engineer|uncle|interview|important)\b/i, fix:m => `an ${m[1]}`, why:["Use 'an' before a vowel sound: an hour, an idea.","Koresha 'an' imbere y'ijwi ry'inyajwi: an hour, an idea."]},
  {re:/\bi want that (you|he|she|they|we)\b/i, fix:m => `I want ${({you:"you",he:"him",she:"her",they:"them",we:"us"})[m[1].toLowerCase()]} to`, why:["Say 'I want you to ...', not 'I want that you ...'.","Vuga 'I want you to ...', ntuvuge 'I want that you ...'."]},
  {re:/\b(can|must|should|will) to (\w+)\b/i, fix:m => `${m[1]} ${m[2]}`, why:["No 'to' after can, must, should or will: I can go.","Nta 'to' nyuma ya can, must, should cyangwa will: I can go."]}
];
// ---- More common learner mistakes (checked against every correct sentence in the app: no false alarms)
const IRR = {went:["go","gone"], ate:["eat","eaten"], came:["come","come"], took:["take","taken"], saw:["see","seen"], had:["have","had"], gave:["give","given"],
  did:["do","done"], bought:["buy","bought"], made:["make","made"], got:["get","got"], wrote:["write","written"], spoke:["speak","spoken"], broke:["break","broken"],
  drank:["drink","drunk"], began:["begin","begun"], ran:["run","run"], swam:["swim","swum"], sang:["sing","sung"], knew:["know","known"], grew:["grow","grown"],
  drove:["drive","driven"], rode:["ride","ridden"], forgot:["forget","forgotten"], chose:["choose","chosen"], fell:["fall","fallen"], flew:["fly","flown"],
  taught:["teach","taught"], brought:["bring","brought"], thought:["think","thought"], found:["find","found"], told:["tell","told"], said:["say","said"],
  sold:["sell","sold"], met:["meet","met"], left:["leave","left"], felt:["feel","felt"], slept:["sleep","slept"], paid:["pay","paid"], read:["read","read"],
  heard:["hear","heard"], understood:["understand","understood"], became:["become","become"], sat:["sit","sat"], stood:["stand","stood"], won:["win","won"], lost:["lose","lost"]};
const PART_OF = Object.fromEntries(Object.values(IRR).map(([b, p]) => [b, p]));
const PAST_IRR = Object.fromEntries(Object.entries(IRR).map(([p, [b]]) => [b, p]));
const VERBS = "play|swim|dance|read|sing|cook|study|watch|eat|go|learn|write|speak|run|travel|work|help|talk|listen|walk|draw|drive|visit|teach|sell|buy|live|stay|come|make|get|see|meet|clean|wash|sleep|pray|wait|use|practise|practice|improve|open|start|finish|call|ask|answer|understand|know|leave|take|give|bring|find|try|carry|need|want|like|love|feel|think|become|win|plant|build|fix|repair|sew|paint|drink|swim";
const ger = v => { v = v.toLowerCase();
  const ex = {run:"running", swim:"swimming", sit:"sitting", get:"getting", put:"putting", stop:"stopping", plan:"planning", begin:"beginning", win:"winning", shop:"shopping", travel:"travelling", die:"dying", lie:"lying", see:"seeing", be:"being", sew:"sewing"};
  return ex[v] || (/[^aeiou]e$/.test(v) ? v.slice(0, -1) + "ing" : v + "ing"); };
const pastOf = v => { v = v.toLowerCase(); if (PAST_IRR[v]) return PAST_IRR[v];
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ied"; if (/e$/.test(v)) return v + "d"; if (/^(stop|plan|shop)$/.test(v)) return v + v.slice(-1) + "ed"; return v + "ed"; };
const baseOfEd = w => { w = w.toLowerCase(); if (IRR[w]) return IRR[w][0];
  if (/ied$/.test(w)) return w.slice(0, -3) + "y"; if (/(pped|nned|tted)$/.test(w)) return w.slice(0, -3);
  if (/(ved|ked|ced|sed|zed|ted|ged|red|ned|led|ded|med|ped|ued|bed)$/.test(w) && /(liv|lik|danc|us|chang|arriv|lov|mov|hop|smil|tak|clos|practis|improv|decid|believ|receiv|car|stor|shar|prepar|compar|invit|writ|translat|creat|celebrat|hat|nam|plac|serv|danc|bak|wip|vot|promis|realis|organis)ed$/.test(w)) return w.slice(0, -1);
  return w.replace(/ed$/, ""); };
const SUBJ3 = "he|she|it|this|that|everybody|everyone|somebody|someone|nobody|my (?:mother|father|sister|brother|friend|teacher|aunt|uncle|cousin|mum|dad|family|son|daughter|husband|wife|neighbou?r)|(?:the|my|our) (?:teacher|doctor|nurse|boy|girl|child|baby|weather|price|food)";
const third3 = v => { v = v.toLowerCase(); return THIRD[v] || (/(s|sh|ch|x|o)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s"); };
const ADJ = {easy:"easier", happy:"happier", big:"bigger", small:"smaller", tall:"taller", short:"shorter", old:"older", young:"younger", cheap:"cheaper", fast:"faster",
  slow:"slower", hard:"harder", nice:"nicer", near:"nearer", far:"further", good:"better", bad:"worse", long:"longer", strong:"stronger", hot:"hotter", cold:"colder",
  busy:"busier", early:"earlier", late:"later", rich:"richer", poor:"poorer", clean:"cleaner", safe:"safer", warm:"warmer", high:"higher", low:"lower", heavy:"heavier",
  quick:"quicker", smart:"smarter", kind:"kinder", funny:"funnier", great:"greater", new:"newer", large:"larger", fat:"fatter", thin:"thinner", wide:"wider", dirty:"dirtier", pretty:"prettier", simple:"simpler"};
const COMPS = Object.values(ADJ).join("|");
const NOUNS = {sister:"sisters", brother:"brothers", friend:"friends", book:"books", student:"students", child:"children", person:"people", man:"men", woman:"women",
  day:"days", week:"weeks", month:"months", year:"years", hour:"hours", minute:"minutes", thing:"things", problem:"problems", language:"languages",
  word:"words", teacher:"teachers", country:"countries", family:"families", girl:"girls", boy:"boys", place:"places", question:"questions", cousin:"cousins",
  kilo:"kilos", tomato:"tomatoes", potato:"potatoes", egg:"eggs", banana:"bananas", mango:"mangoes", chair:"chairs", table:"tables", class:"classes", subject:"subjects",
  room:"rooms", house:"houses", car:"cars", bus:"buses", game:"games", song:"songs", foot:"feet", tooth:"teeth", parent:"parents", son:"sons", daughter:"daughters", goal:"goals", dollar:"dollars", franc:"francs", pen:"pens", phone:"phones", shop:"shops", job:"jobs", idea:"ideas"};
const NUMS = "two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|hundred|many|several|few|a few|a lot of|lots of|some|these|those|both|all my|all the|[2-9]|\\d{2,4}";
const JOBS = "student|teacher|nurse|doctor|farmer|driver|refugee|engineer|tailor|mechanic|footballer|singer|journalist|carpenter|cook|businessman|businesswoman|pupil|volunteer|lawyer|pilot|soldier|pastor|accountant|electrician|hairdresser";
const art = w => /^[aeiou]/i.test(w) && !/^(uni|use|eu|one)/i.test(w) ? "an" : "a";
const keepCase = (orig, rep) => /^[A-Z]/.test(orig) ? rep.charAt(0).toUpperCase() + rep.slice(1) : rep;
const W = (en, rw) => [en, rw];
ERR_RULES.push(
  // be: agreement
  {re:new RegExp(`(?<!\\bif )\\b(${SUBJ3}) are\\b`, "i"), fix:m => keepCase(m[0], `${m[1]} is`), why:W("With he, she, it and one person or thing, use 'is': she is.","Hamwe na he, she, it n'ikintu kimwe, koresha 'is': she is.")},
  {re:/\b(they|we|you|people|my parents|my friends|the children|children|students) was\b/i, fix:m => keepCase(m[0], `${m[1]} were`), why:W("With we, you, they and plurals, use 'were': they were.","Hamwe na we, you, they n'ubwinshi, koresha 'were': they were.")},
  {re:/\b(everybody|everyone|nobody|somebody|someone) (are|have|were)\b/i, fix:m => keepCase(m[0], `${m[1]} ${({are:"is",have:"has",were:"was"})[m[2].toLowerCase()]}`), why:W("Everybody and everyone take a singular verb: everybody is happy.","Everybody na everyone bikurikirwa n'inshinga y'umwe: everybody is happy.")},
  // do: agreement
  {re:new RegExp(`\\b(${SUBJ3}) (don't|do not)\\b`, "i"), fix:m => keepCase(m[0], `${m[1]} ${m[2].toLowerCase() === "don't" ? "doesn't" : "does not"}`), why:W("With he, she or it, use doesn't: she doesn't like.","Hamwe na he, she cyangwa it, koresha doesn't: she doesn't like.")},
  {re:new RegExp(`\\b(${SUBJ3}) (doesn't|does not|didn't|did not|can't|cannot|won't|will not) (likes|wants|goes|has|plays|lives|works|needs|knows|loves|says|makes|comes|thinks|speaks|does|studies|eats|tries|helps)\\b`, "i"), fix:m => keepCase(m[0], `${m[1]} ${m[2]} ${UNS[m[3].toLowerCase()]}`), why:W("After doesn't, didn't, can't or won't, use the base verb: she doesn't like.","Nyuma ya doesn't, didn't, can't cyangwa won't, koresha inshinga y'ibanze.")},
  // third person: more verbs
  {re:new RegExp(`(?<!\\b(?:does|do|did|can|could|will|would|should|must|may|might|to|let|make|help|and|or|can't|cannot|won't|couldn't|wouldn't|shouldn't|didn't|doesn't|don't|is|was|are|were|in|at|on|of|from|near|for|with|about|by|like|than|say|says|said|tell|told|make|made|eat|ate|see|saw|take|took|give|gave|put|keep|find|found|want|need|have|had|get|got|bring|buy|bought|read|write|wrote|watch|use|try|call|play|cook|sell|sold|leave|show|know|feel|think)\\s)\\b(${SUBJ3}) (depend|seem|mean|cost|take|sell|look|feel|rain|happen|start|begin|finish|open|close|teach|sing|dance|cook|pray|wait|stay|run|drive|carry|wash|clean|sleep|travel|read|write|watch|visit|use|buy|pay|call|ask|answer|understand|remember|forget|believe|enjoy|prefer|hope|plan|try|grow|keep|leave|bring|find|show|tell|give|get|make|go|have|do|like|want|live|study|play|work|need|help|know|love|eat|say|come|think|speak|walk|sell|build|fix|repair|sew)\\b(?! (?:me to|of))(?!\\s*[?])(?! (?:does|do|did|is|are|was|were|will|can|has|have|should|must|may|might|would|could)\\b)`, "i"), fix:m => keepCase(m[0], `${m[1]} ${third3(m[2])}`), why:W("After he, she or it, add -s to the verb: it depends, she lives.","Nyuma ya he, she cyangwa it, ongeraho -s ku nshinga: it depends, she lives.")},
  // auxiliaries followed by the wrong verb form
  {re:/\b(did|didn't|did not)( (?:you|he|she|it|we|they|i|your \w+|the \w+))? (went|ate|came|took|saw|had|gave|did|bought|made|got|wrote|spoke|ran|knew|told|said|sold|met|left|felt|slept|paid|heard|found|thought|brought|taught|became|won|lost|[a-z]{3,}ed)\b/i,
    fix:m => keepCase(m[0], `${m[1]}${m[2] || ""} ${baseOfEd(m[3])}`), why:W("After did / didn't, use the base verb: Did you go? I didn't see.","Nyuma ya did / didn't, koresha inshinga y'ibanze: Did you go? I didn't see.")},
  {re:/\b(can|could|will|would|should|must|may|might|can't|cannot|won't|wouldn't|shouldn't|couldn't) (sings|goes|plays|likes|wants|comes|makes|speaks|works|studies|has|does|helps|lives|went|came|ate|saw|took|had|did|got|going|coming|playing|singing|studying|working|speaking|learning|making|having|doing|getting|helping|living|eating|seeing|taking|visiting|reading|writing)\b/i,
    fix:m => { const w = m[2].toLowerCase(); return keepCase(m[0], `${m[1]} ${UNS[w] || (IRR[w] && IRR[w][0]) || ING[w] || (/ing$/.test(w) ? w.replace(/ing$/, "") : w.replace(/s$/, ""))}`); },
    why:W("After can, will, should, must…, use the base verb: she can sing, I will go.","Nyuma ya can, will, should, must…, koresha inshinga y'ibanze: she can sing, I will go.")},
  {re:/\b(have|has|had|haven't|hasn't|hadn't|i've|you've|we've|they've|he's|she's) (went|saw|ate|came|took|gave|did|wrote|spoke|broke|drank|began|ran|swam|sang|knew|grew|drove|rode|forgot|chose|fell|flew|become)\b(?! (?:a|an|the|my) )/i,
    fix:m => { const w = m[2].toLowerCase(); return keepCase(m[0], `${m[1]} ${w === "become" ? "become" : IRR[w][1]}`); },
    why:W("After have / has, use the past participle: I have gone, she has seen.","Nyuma ya have / has, koresha 'past participle': I have gone, she has seen.")},
  {re:/\b(i am|i'm|you are|you're|we are|we're|they are|they're|he is|he's|she is|she's) (live|go|study|work|play|eat|come|want|need|know|speak|learn|teach|sell|buy|walk|cook|write|read|watch|visit|stay|agree|think|have|prefer|believe|understand|remember)\b(?! (?:music|show|stream|match))/i,
    fix:m => { const sub = m[1].toLowerCase().replace(/'(m|re|s)$|( am| are| is)$/, "").trim(); const s3 = /^(he|she)$/.test(sub); return keepCase(m[0], `${m[1].split(/[ ']/)[0]} ${s3 ? third3(m[2]) : m[2]}`); },
    why:W("Don't put am/is/are before a normal verb: I live (or I am living), he studies.","Ntushyire am/is/are imbere y'inshinga isanzwe: I live (cyangwa I am living), he studies.")},
  {re:/\b(i|he|she|we|they|you) (was|were) (go|come|eat|see|visit|play|study|work|watch|buy|take|have|do|make|help|meet|sleep|cook|pray|live)\b/i,
    fix:m => keepCase(m[0], `${m[1]} ${pastOf(m[3])}`), why:W("For finished actions, use the past tense: I went (not 'I was go').","Ku bikorwa byarangiye, koresha igihe cyashize: I went (si 'I was go').")},
  {re:/\b(i am|i'm|he is|he's|she is|she's|we are|they are) born\b/i, fix:m => keepCase(m[0], `${/^(i|he|she)/i.test(m[1]) ? m[1].split(/[ ']/)[0] + " was" : m[1].split(" ")[0] + " were"} born`), why:W("Birth is in the past: I was born in 2005.","Kuvuka ni ibyashize: I was born in 2005.")},
  {re:/\bif (i|you|he|she|it|we|they) will (\w+)/i, fix:m => keepCase(m[0], `if ${m[1]} ${/^(he|she|it)$/i.test(m[1]) ? third3(m[2]) : m[2]}`), why:W("After 'if', use the present, not 'will': If I have money, I will buy…","Nyuma ya 'if', koresha igihe cy'ubu, si 'will': If I have money, I will buy…")},
  // verb patterns
  {re:new RegExp(`\\b(like|likes|liked|love|loves|loved|hate|hates|prefer|prefers) (${VERBS})\\b(?! (?:you|me|him|her|it|this|that|us|them)\\b)`, "i"), fix:m => keepCase(m[0], `${m[1]} ${ger(m[2])}`), why:W("After like / love, use -ing or to: I like playing (or I like to play).","Nyuma ya like / love, koresha -ing cyangwa to: I like playing.")},
  {re:new RegExp(`\\b(enjoy|enjoys|enjoyed|finish|finished|mind|avoid|avoided|keep|kept|practise|practice|suggest|suggested|imagine) to (${VERBS})\\b`, "i"), fix:m => keepCase(m[0], `${m[1]} ${ger(m[2])}`), why:W("After enjoy, finish, avoid, keep…, use -ing: I enjoy dancing.","Nyuma ya enjoy, finish, avoid, keep…, koresha -ing: I enjoy dancing.")},
  {re:/\b(make|makes|made|let|lets) (me|him|her|us|them|you|people|students) to (\w+)/i, fix:m => keepCase(m[0], `${m[1]} ${m[2]} ${m[3]}`), why:W("After make / let + person, no 'to': she makes me understand.","Nyuma ya make / let + umuntu, nta 'to': she makes me understand.")},
  {re:/\b(discuss|discussed|discussing|discusses) about\b/i, fix:m => m[1], why:W("Say 'discuss the problem', without 'about'.","Vuga 'discuss the problem', nta 'about'.")},
  {re:/\b(said|say|says) (me|him|her|us|them)\b/i, fix:m => keepCase(m[0], `${({said:"told", say:"tell", says:"tells"})[m[1].toLowerCase()]} ${m[2]}`), why:W("Use tell + person: she told me (or she said to me).","Koresha tell + umuntu: she told me (cyangwa she said to me).")},
  {re:/\b(i am|i'm|we are|we're|they are|they're|you are|you're|he is|he's|she is|she's) (here|there|in [a-z]+|at [a-z]+) since\b/i,
    fix:m => { const s = m[1].toLowerCase().split(/[ ']/)[0]; return keepCase(m[0], `${s} ${/^(he|she)$/.test(s) ? "has" : "have"} been ${m[2]} since`); }, why:W("From a start time until now, use have been: I have been here since Monday.","Kuva igihe runaka kugeza ubu, koresha have been: I have been here since Monday.")},
  {re:/\b(i|you|we|they|he|she|it|have|has)( have| has)? (eat|go|see|take|do|write|speak|give|buy|drink|know|forget|choose|break|finish|study|visit|live|play|learn|watch|start|try|travel|meet|sell|win|lose)\b(?! (?:to|it|them|me|him|her|us)\b)(?= |\.|!|,|$)/i,
    fix:m => { if (!m[2] && !/^ha(ve|s)$/i.test(m[1])) return m[0]; const v = m[3].toLowerCase(); return `${m[1]}${m[2] || ""} ${PART_OF[v] || pastOf(v)}`; },
    test:m => !!m[2] || /^ha(ve|s)$/i.test(m[1]),
    why:W("After have / has, use the past participle: I have eaten, she has finished.","Nyuma ya have / has, koresha 'past participle': I have eaten, she has finished.")},
  {re:/\b(want|wants|wanted|need|needs|needed|would like|hope|hopes|plan|plans|decide|decided|try|tries|tried|learn|learning|going) (become|be|go|study|learn|buy|see|visit|play|get|make|start|travel|find|speak|meet|come|stay|finish|improve)\b/i,
    fix:m => `${m[1]} to ${m[2]}`, why:W("Use 'to' before the verb: I want to become a nurse.","Koresha 'to' imbere y'inshinga: I want to become a nurse.")},
  {re:/\bmany (informations?|advices?|money|water|rice|homeworks?|furnitures?|equipments?|knowledge|bread|sugar|milk|food|luggage)\b/i, fix:m => `much ${m[1].replace(/s$/i, "")}`, why:W("Use 'much' with things you can't count: much information, much money.","Koresha 'much' ku bidashobora kubarwa: much information, much money.")},
  // nouns and articles
  {re:/\b(informations|advices|furnitures|equipments|homeworks|luggages|knowledges|evidences|feedbacks|stuffs)\b/i, fix:m => m[1].replace(/s$/i, ""), why:W("This word has no plural -s: information, advice, homework.","Iri jambo ntirigira -s y'ubwinshi: information, advice, homework.")},
  {re:/\b(childrens|womens|mens|peoples|feets|teeths)\b/i, fix:m => keepCase(m[0], ({childrens:"children", womens:"women", mens:"men", peoples:"people", feets:"feet", teeths:"teeth"})[m[1].toLowerCase()]), why:W("This plural has no -s: children, people, women.","Ubu bwinshi ntibugira -s: children, people, women.")},
  {re:new RegExp(`\\b(${NUMS}) (${Object.keys(NOUNS).join("|")})\\b(?!['’]s)`, "i"), fix:m => keepCase(m[0], `${m[1]} ${NOUNS[m[2].toLowerCase()]}`), why:W("After two, many, some, these…, use the plural: two sisters.","Nyuma ya two, many, some, these…, koresha ubwinshi: two sisters.")},
  {re:/\b[Aa]n ([bcdfgjklmnpqrstvwxyz][a-z]+)\b/, fix:m => keepCase(m[0], `a ${m[1]}`), why:W("Use 'a' before a consonant sound: a teacher, a book.","Koresha 'a' imbere y'ijwi ry'ingombajwi: a teacher, a book.")},
  {re:/(?:\b[aA](?<=(?:^|[.!?]\s+)A|a)) (?!one\b|once\b|uni|use|usual|euro|eu)([aeio][a-z]+|un[a-z]+|umbrella|ugly|hour|honest)\b/, fix:m => keepCase(m[0], `an ${m[1]}`), why:W("Use 'an' before a vowel sound: an apple, an hour.","Koresha 'an' imbere y'ijwi ry'inyajwi: an apple, an hour.")},
  {re:new RegExp(`\\b(i am|i'm|he is|he's|she is|she's|you are|you're|my \\w+ is|i want to be|i want to become|i would like to be|i would like to become) (${JOBS})\\b`, "i"), fix:m => keepCase(m[0], `${m[1]} ${art(m[2])} ${m[2]}`), why:W("Use a / an before a job: I am a student.","Koresha a / an imbere y'umwuga: I am a student.")},
  {re:/\bhow many (money|water|time|information|rice|bread|sugar|milk|homework|advice|food|salt|oil|work|flour|meat)\b/i, fix:m => keepCase(m[0], `how much ${m[1]}`), why:W("Use 'how much' with things you can't count: how much money.","Koresha 'how much' ku bidashobora kubarwa: how much money.")},
  // comparisons
  {re:new RegExp(`\\bmore (${Object.keys(ADJ).join("|")})\\b(?! (?:and|or|of)\\b)`, "i"), fix:m => ADJ[m[1].toLowerCase()], why:W("Short adjectives take -er, not 'more': easier, taller, better.","Ibisobanuro bigufi bifata -er, si 'more': easier, taller, better.")},
  {re:new RegExp(`\\bmore (${COMPS})\\b`, "i"), fix:m => m[1], why:W("Don't use 'more' with -er words: older, not 'more older'.","Ntukoreshe 'more' hamwe na -er: older, si 'more older'.")},
  {re:/\b(the )?most (best|worst|biggest|smallest|oldest|youngest|tallest|easiest|happiest)\b/i, fix:m => `${m[1] || "the "}${m[2]}`, why:W("Don't use 'most' with -est words: the best.","Ntukoreshe 'most' hamwe na -est: the best.")},
  // other common ones
  {re:/\b(don't|doesn't|didn't|do not|does not|did not|can't|cannot|won't|never)( \w+)? (nothing|nobody|nowhere|no one)\b/i, fix:m => keepCase(m[0], `${m[1]}${m[2] || ""} ${({nothing:"anything", nobody:"anybody", nowhere:"anywhere", "no one":"anyone"})[m[3].toLowerCase()]}`), why:W("Use only one negative: I don't have anything (or I have nothing).","Koresha uburyo bumwe bwo guhakana: I don't have anything (cyangwa I have nothing).")},
  {re:/\bthere (have|has) (a|an|many|some|no|two|three|four|five|lots|a lot|\d+)\b/i, fix:m => keepCase(m[0], `there ${/^(a|an)$/i.test(m[2]) ? "is" : "are"} ${m[2]}`), why:W("Say 'there is / there are', not 'there have': there are many people.","Vuga 'there is / there are', si 'there have': there are many people.")},
  {re:/(^|[.!?]\s+)me,? i\b/i, fix:m => `${m[1]}I`, why:W("Don't say 'Me I'. Just say 'I'.","Ntuvuge 'Me I'. Vuga 'I' gusa.")},
  {re:/(^|[.!?]\s+)(is|was) (very |so |really |too )?(good|nice|bad|important|difficult|easy|hard|true|fine|beautiful|interesting|possible|necessary|hot|cold|sad|great|fun|boring|expensive|cheap|far|near)\b(?!\s*\?)/i, fix:m => `${m[1]}${m[2][0] === m[2][0].toUpperCase() ? "It" : "it"} ${m[2].toLowerCase()} ${m[3] || ""}${m[4]}`, why:W("English sentences need a subject: It is very nice.","Interuro y'Icyongereza ikenera uwakoze: It is very nice.")},
  {re:/\b(i am|i'm|we are|we're|they are|i feel|i felt|i was|we were|he is|she is|he was|she was) (very |so |really |too )?(interesting|boring|exciting|tiring|confusing|worrying|surprising|disappointing) (in|about|with)\b/i,
    fix:m => `${m[1]} ${m[2] || ""}${m[3].replace(/ing$/, "ed")} ${m[4]}`, why:W("For how you feel, use -ed: I am interested in music, I am bored.","Ku byo wiyumva, koresha -ed: I am interested in music, I am bored.")},
  {re:/\b(i am|i'm|i feel|i felt|i was|we are|we were) (very |so |really |too )?(boring|tiring|confusing)\b(?! (?:\w+))/i, fix:m => `${m[1]} ${m[2] || ""}${m[3].replace(/ing$/, "ed")}`, why:W("For how you feel, use -ed: I am bored, I am tired.","Ku byo wiyumva, koresha -ed: I am bored, I am tired.")},
  {re:/\b(like|likes|love|loves|enjoy|enjoys) very much (the |my |playing |watching |reading )?(\w+)/i, fix:m => `${m[1]} ${m[2] || ""}${m[3]} very much`, why:W("Put 'very much' at the end: I like football very much.","Shyira 'very much' ku iherezo: I like football very much.")},
  {re:/\bbecause (is|was) /i, fix:m => `because it ${m[1]} `, why:W("English needs a subject: because it is good.","Icyongereza gikenera uwakoze: because it is good.")},
  {re:/(?<!\b(?:the|a|very|so|too|is|are|was|were|am|be|my|our|his|her|their|look|looks|feel|feels|still|quite|really|i'm|you're|we're|they're)\s)\byoung (feel|feels|are|have|need|want|find|can|cannot|can't|should|do|don't|leave|stop|drop|must|go|work|face|struggle)\b/i,
    fix:m => keepCase(m[0], `young people ${m[1]}`), why:W("'Young' is an adjective: say 'young people'.","'Young' ni inyito: vuga 'young people'.")},
  {re:/\b(feel|feels|felt) (it )?(hard|difficult|easy) to\b/i, fix:m => `${({feel:"find", feels:"finds", felt:"found"})[m[1].toLowerCase()]} it ${m[3]} to`, why:W("Say 'find it hard to…': young people find it hard to continue.","Vuga 'find it hard to…': young people find it hard to continue.")},
  {re:/\b(the )?governor (should|must|has to|needs to|could|would|can|will) (pay|fund|help|support|provide|give|build)\b/i, fix:m => `${m[1] || "the "}government ${m[2]} ${m[3]}`, why:W("A 'governor' is one person; for a country, say 'the government'.","'Governor' ni umuntu umwe; ku gihugu, vuga 'the government'.")},
  {re:/\b(community|refugee|underserved|poor|local|village|camp) kid\b/i, fix:m => `${m[1]} kids`, why:W("Many children: 'kids', with -s.","Abana benshi: 'kids', na -s.")},
  {re:/^yeah,?\s+/i, fix:() => "Yes, ", why:W("In a discussion, say 'Yes,' instead of 'Yeah'.","Mu mpaka, vuga 'Yes,' aho kuvuga 'Yeah'.")},
  {re:/\bby foot\b/i, fix:() => "on foot", why:W("Say 'on foot': I go to school on foot.","Vuga 'on foot': I go to school on foot.")},
  {re:/\bwe are (two|three|four|five|six|seven|eight|nine|ten|\d+) in (my|our) (family|house|home)\b/i, fix:m => keepCase(m[0], `there are ${m[1]} of us in ${m[2]} ${m[3]}`), why:W("Say 'There are five of us in my family'.","Vuga 'There are five of us in my family'.")},
  {re:/\b(yesterday|last (?:week|year|month|night|sunday|monday|tuesday|wednesday|thursday|friday|saturday)|(?:two|three|\d+) (?:days|weeks|months|years) ago),? (i|we|they|he|she|you) (go|eat|come|see|have|take|play|study|visit|help|watch|buy|meet|cook|walk|sleep|work|talk|start|finish|learn|win|lose|travel|sell|get|make|do|write|read|call|clean|dance)\b/i,
    fix:m => keepCase(m[0], `${m[1]} ${m[2]} ${pastOf(m[3])}`), why:W("Use the past tense for finished time: Yesterday I went.","Koresha igihe cyashize ku gihe cyarangiye: Yesterday I went.")}
);

const LOWER_I = /(^|\s)i(\s|'|$)/;
function findMistakes(text, typed){
  const out = [];
  const seenWhy = new Set();
  for (const r of ERR_RULES){
    const m = text.match(r.re);
    if (m && r.test && !r.test(m)) continue;
    if (m && !seenWhy.has(r.why[0])){ seenWhy.add(r.why[0]); out.push({orig:text, fixed:text.replace(r.re, (...a) => r.fix(a)), why:r.why, key:r.why[0]}); }
  }
  const capFix = s => s.replace(/(^|\s)i(?=\s|'|$)/g, "$1I").replace(/^([a-z])/, c => c.toUpperCase());
  if (typed && (LOWER_I.test(text) || /^[a-z]/.test(text.trim()) && text.trim().split(/\s+/).length >= 4))
    out.push({orig:text, fixed:capFix(text.trim()), why:["Use a capital letter for 'I' and at the start of a sentence.","Koresha inyuguti nkuru kuri 'I' no ku ntangiriro y'interuro."], key:"capitals"});
  if (out.length){ // combine fixes into one corrected sentence (repeat: one fix can reveal the next)
    let s = text.trim();
    for (let pass = 0; pass < 3; pass++){ const before = s; for (const r of ERR_RULES) s = s.replace(r.re, (...a) => r.fix(a)); if (s === before) break; }
    if (typed) s = capFix(s);
    out.forEach(o => o.fixed = s);
  }
  return out;
}

let C = null; // live conversation (also saved in S.convo for pause and resume)
// The learner chooses who to talk with: Talia (a woman) or Rowan (a man). Uncommon English names that phone voices say clearly, out of respect for people with popular names. Every conversation uses that partner.
const PARTNERS = {f:{name:"Talia", face:"👩🏾", label:["Woman","Umugore"]}, m:{name:"Rowan", face:"👨🏾", label:["Man","Umugabo"]}};
const ROLE_NAMES = {meet:["Ana", "", ""], clinic:["Claire", "Nurse ", "Nurse "], interview:["Kamau", "Ms ", "Mr "], any:["", "", ""],
  "ai-free":["Amani", "", ""], date:["", "", ""], "ai-date":["", "", ""], "ai-market":["Uwase", "Mama ", "Papa "], "ai-opinion":["Habimana", "Ms ", "Mr "]};
const _cv = {};
function personalize(base, g){
  const r = ROLE_NAMES[base.id] || ["", "", ""], P = PARTNERS[g];
  const who = r[g === "f" ? 1 : 2] + P.name;
  const swap = x => r[0] ? x.replace(new RegExp("\\b(?:Mr |Ms |Mama |Nurse )?" + r[0] + "\\b", "g"), m => /^(Mr|Ms|Mama|Nurse) /.test(m) ? who : P.name) : x;
  return Object.assign({}, base, {who, face:`<img class="fimg" src="${PARTNER_PHOTO[g]}" alt="">`, role:base.role.map(x => swap(x).split("{who}").join(P.name)),
    steps:base.steps.map(st => Object.assign({}, st, {say:swap(st.say).split("{who}").join(P.name)}))});
}
const partnerOf = id => (C && C.id === id && C.partner) || S.partner || "f";
const convoById = (id, g0) => {
  const base = CONVOS.find(c => c.id === id) || AI_CONVOS.find(c => c.id === id);
  if (!base) return base;
  const g = g0 || partnerOf(id), k = id + g;
  return _cv[k] || (_cv[k] = personalize(base, g));
};
const convLv = () => (C && C.lv) || convoById(C.id).lv;
function convSay(text, mood){
  const rate = {A1:0.8, A2:0.85, B1:0.95}[convLv()] || 1;
  C.lastPartnerAt = Date.now(); C.lastPartnerWords = text.split(/\s+/).length;
  if (C.video) showMood(mood || moodOf(text), "before");
  if (HUB.voices && !africanVoice()) return hubVoice(text, rate, mood);   // Hub voice, unless the phone has an East African English voice
  if (C.video) avatarSay(text, rate, mood); else speak(text, rate);
}
// Faces: the partner reacts like a person: laughs at funny things, looks surprised, smiles warmly, thinks.
function moodOf(text){
  if (/\b(haha+|hehe|that's funny|so funny)\b/i.test(text)) return "laugh";
  if (/\b(wow|really\?|no way|amazing)\b/i.test(text)) return "surprised";
  if (/\b(sorry|you matter|take care|thank you for being honest)\b/i.test(text)) return "warm";
  return HAPPY.test(text) ? "smile" : null;
}
function showMood(mood, when){
  if (!mood) return;
  const k = mood === "warm" ? "smile" : mood;
  if (["laugh", "smile", "surprised", "thinking"].includes(k)) flashAv(k, when === "before" ? (k === "laugh" ? 1500 : 1200) : 2200);
  else if (k === "nod") flashAv("nod", 1400);
}
// Natural Piper voice from the Hub; falls back to the phone's voice.
let hubAudio = null;
async function hubVoice(text, rate, mood){
  const me = C;
  try {
    const r = await fetch("/api/tts", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({text, partner:C.partner})});
    if (!r.ok) throw new Error("tts");
    const url = URL.createObjectURL(await r.blob());
    if (C !== me) return;
    if (hubAudio){ try { hubAudio.pause(); } catch(e){} }
    const a = new Audio(url); hubAudio = a; a.playbackRate = Math.max(0.85, rate);
    if (C.video) setAv("talking", true);
    const done = () => { if (C && C.video){ setAv("talking", false); showMood(mood || moodOf(text), "after"); } URL.revokeObjectURL(url); };
    a.onended = done; a.onerror = done; await a.play();
  } catch(e){ if (C === me){ if (C.video) avatarSay(text, rate, mood); else speak(text, rate); } }
}
// hands-free: when the partner has finished talking, the microphone opens by itself
function autoMicSoon(){
  if (!C || !C.handsFree || C.done) return;
  clearInterval(C.autoMicT); const me = C, t0 = Date.now();
  C.autoMicT = setInterval(() => {
    if (C !== me || S.screen !== "convo" || C.done || C.mode !== "voice"){ clearInterval(me.autoMicT); return; }
    const talking = (("speechSynthesis" in window) && (speechSynthesis.speaking || speechSynthesis.pending)) || (typeof hubAudio !== "undefined" && hubAudio && !hubAudio.paused && !hubAudio.ended);
    if (!talking && !C.thinking && !C.listening && Date.now() - t0 > 700){ clearInterval(me.autoMicT); if (!speechBlocked() && !C.voiceFail) convListen(); }
    if (Date.now() - t0 > 60000) clearInterval(me.autoMicT);
  }, 300);
}
function partnerLine(text, mood){
  C.log.push({who:"them", text}); convSay(text, mood); autoMicSoon();
  C.startedAt = C.startedAt || Date.now();
  if (!C.breakShown && Date.now() - C.startedAt > 25 * 60000){ C.breakShown = true; setTimeout(() => toast(t("breakNote")), 2500); }
}
function fillName(s){ return s.split("{uname}").join(C.uname || (S.profile ? S.profile.name : "friend")).split("{topic}").join(C.topic || "anything you like"); }
function startConvo(id, mode, opts){
  integReset();
  AV = {talking:false, smile:false, laugh:false, nod:false};
  C = {partner:S.partner || "f", topic:opts && opts.topic || "", video: mode === "video", cam:false, camSecs:0, faceSecs:0, activeSecs:0, id, step:0, log:[], slots:{}, followed:false, branched:false, done:false, uname:null, mode:"voice", lastPartnerAt:0, lastPartnerWords:0, hes:0, voiceWords:0, voiceMs:0};
  const cv0 = convoById(id); if (cv0.ai){ C.ai = cv0.ai; const lv = myLevel(); C.lv = LEVELS.indexOf(lv) < LEVELS.indexOf(cv0.lv) ? cv0.lv : lv; C.aiFails = 0; }
  const open = C.ai === "free" && C.topic ? `Hi! I'm ${PARTNERS[C.partner].name}. I'd love to talk about ${C.topic} with you. What would you like to tell me about it?` : convoById(id).steps[0].say;
  partnerLine(fillName(open)); saveConvo();
}
function saveConvo(){ S.convo = C ? JSON.parse(JSON.stringify(C)) : null; save(); }
function learnerSays(text, how, durMs){
  text = text.trim(); if (!text || !C || C.done) return;
  const cv = convoById(C.id), st = cv.steps[C.step];
  C.showHint = false;
  if (C.thinking || C.ending) return;
  const back = cv.ai ? "What else would you like to talk about?" : fillName(st.say);
  if (DISTRESS.test(text)){ C.log.push({who:"me", text:"[kept private]", how, skip:true}); C.care = true; partnerLine(CARE_REPLY); saveConvo(); return; }
  if (UNSAFE.test(text)){ C.log.push({who:"me", text:"[removed]", how, skip:true}); partnerLine("Let's keep our conversation kind and about learning English. " + back); saveConvo(); return; }
  if (PRIVATE.test(text)){ C.log.push({who:"me", text:"[personal details removed]", how, skip:true}); partnerLine("Please don't share phone numbers, emails or addresses here. Let's continue: " + back); saveConvo(); return; }
  C.log.push({who:"me", text, how, step:C.step, q:(C.log.filter(x => x.who === "them").slice(-1)[0] || {}).text || ""});
  if (C.video){ if (FUNNY.test(text)) flashAv("laugh", 1600); else if (/\b(thank|thanks|yes|great|love|happy)\b/i.test(text)) flashAv("smile", 1500); }
  if (how === "voice"){ const n = text.split(/\s+/).length; C.voiceWords += n; C.voiceMs += Math.max(1500, n * 300, durMs || 0); }   // never above about 200 words per minute
  if (cv.ai){ saveConvo(); aiReply(); return; }
  const chat = smallTalk(text, cv);
  if (!chat && aiAvailable() && !(st.slot && st.slot.test(text) && cv.id !== "any") && (/\?\s*$/.test(text) || (ASKING.test(text) && !/\bmy advice\b/i.test(text)))){
    C.thinking = true; if (C.video) flashAv("thinking", 1800); render(); scrollChat();
    const me = C;
    askAside(text).then(r => {
      if (C !== me) return; C.thinking = false;
      const q = (fillName(st.say).match(/[^.!?]*\?/g) || []).pop();
      const ans = r && r.reply ? (r.reply.replace(/\s*[^.!?]*\?\s*$/, "").trim() || r.reply) : "Good question!";
      partnerLine(ans + (q ? " Anyway, " + q.trim().replace(/^./, c => c.toLowerCase()) : ""), r && r.mood);
      saveConvo(); render(); scrollChat();
    }).catch(() => { if (C !== me) return; C.thinking = false; partnerLine("Sorry, I couldn't think of an answer right now. " + fillName(st.say)); render(); });
    return;
  }
  if (chat){   // answer what the learner said or asked, then go back to the question
    const q = (fillName(convoById(C.id).steps[C.step].say).match(/[^.!?]*\?/g) || []).pop();
    partnerLine(chat.reply + (chat.keep === false || !q ? "" : " " + (chat.joiner ?? "So, ") + q.trim().replace(/^./, c => chat.joiner === "" ? c : c.toLowerCase())), chat.mood);
    saveConvo(); return;
  }
  if (C.step === 0 && cv.id === "meet"){ const m = text.match(/(?:name is|i am|i'm|call me)\s+([A-Za-zÀ-ɏ'-]+)/i); if (m) C.uname = m[1][0].toUpperCase() + m[1].slice(1); }
  if (st.slot && st.slot.test(text)) C.slots[C.step] = true;
  const wc = text.split(/\s+/).filter(Boolean).length;
  const fl = FOLLOW[cv.lv] || FOLLOW.B1;
  if (!C.followed && !C.branched && wc < MIN_WORDS[cv.lv]){ C.followed = true; partnerLine(fl[C.step % fl.length]); saveConvo(); return; }
  const br = !C.branched && st.branches && st.branches.find(b => b.re.test(text));
  if (br){ C.branched = true; partnerLine(br.say); saveConvo(); return; }
  C.step++; C.followed = false; C.branched = false;
  const next = cv.steps[C.step];
  partnerLine(fillName(next.say));
  if (next.end) C.done = true;
  saveConvo();
}
// Offline partner: understands common things learners say or ask, so the guided talk still feels like a real conversation.
const ME = {f:{from:"Kigali", likes:"music, especially gospel and afrobeat, and cooking with my sister", fav:"isombe with rice"},
            m:{from:"Kigali", likes:"football, reading and listening to music", fav:"brochettes with chips"}};
function smallTalk(text, cv){
  const x = text.toLowerCase(), g = C.partner || "f", me = ME[g], name = PARTNERS[g].name;
  // the learner wants a new topic: "let's talk about music", "change the topic to football"
  const nt = x.match(/\b(?:let'?s talk about|talk about|change (?:the )?topic to|can we talk about|i want to talk about)\s+([a-z' -]{2,30}?)\s*[.!?]*$/);
  if (nt && cv.id === "any" && !UNSAFE.test(nt[1])){ C.topic = nt[1].trim(); C.step = 0; C.awaitTopic = false; return {reply:`Sure, let's talk about ${C.topic}!`, mood:"smile", joiner:""}; }
  // the learner is unhappy with the conversation: say sorry and let them lead
  if (/\b(out of (the )?topic|off (the )?topic|not related|not listening|you don'?t (understand|listen)|that'?s not what i (asked|said)|answer my question|you are not answering|boring|change the topic|something else|another topic)\b/.test(x)){
    if (cv.id === "any"){ C.awaitTopic = true; return {reply:"Sorry about that, you're right! What would you like to talk about? You can choose any topic or ask me anything.", mood:"warm", keep:false}; }
    return {reply:"Sorry about that! In this conversation we're practising one situation, but you can start \"Talk about anything\" for any topic.", mood:"warm"};
  }
  if (C.awaitTopic && cv.id === "any" && !/\?\s*$/.test(text)){
    C.awaitTopic = false;
    const tp = x.replace(/^(i want to talk about|about|let'?s talk about|maybe|i think)\s+/, "").replace(/[.!]+$/, "").trim();
    if (tp.split(/\s+/).length <= 4 && !UNSAFE.test(tp)){ C.topic = tp; C.step = 0; return {reply:`Great, ${tp} it is!`, mood:"smile", joiner:""}; }
  }
  if (/\b(you are|you're|you look) (so |very |really )?(beautiful|pretty|cute|handsome|gorgeous|lovely)\b/.test(x))
    return {reply:"Thank you, that's very kind of you! You can use that to give a nice compliment in English.", mood:"warm"};
  if (/\b(be my (girl ?friend|boy ?friend|wife|husband|lover|baby)|marry me|i (really )?(love|luv) (you|u)|love you|i miss you|date me|go out with me|kiss)\b/.test(x))
    return {reply:`That's very kind of you, thank you! But I'm an AI practice partner, so I can't be anyone's ${g === "f" ? "girlfriend" : "boyfriend"}. I'm happy to keep practising English with you, and I hope you meet someone special in real life.`, mood:"warm"};
  if (/\b(are you (real|human|a robot|an ai|a person)|who made you)\b/.test(x))
    return {reply:`I'm an AI practice partner in SautiLearn, not a real person. But I really enjoy talking with you!`, mood:"smile"};
  if (/\b(how old are you|your age)\b/.test(x)) return {reply:"Haha, I'm an AI, so I don't have a real age. Think of me as about twenty!", mood:"laugh"};
  if (/\bwhere (are you from|do you live)\b/.test(x)) return {reply:`I'm from ${me.from}. It's a beautiful city with many hills.`, mood:"smile"};
  if (/\bwhat('s| is) your (name)\b/.test(x)) return {reply:`My name is ${name}.`, mood:"smile"};
  if (/\b(what do you like|your hobb|what about you|and you\??$|do you like)\b/.test(x)) return {reply:`I like ${me.likes}.`, mood:"smile"};
  if (/\b(favou?rite food|what do you eat)\b/.test(x)) return {reply:`My favourite food is ${me.fav}. Delicious!`, mood:"smile"};
  if (/\b(how are you|how is your day|how's your day)\b/.test(x) && C.step > 0) return {reply:"I'm doing well, thank you for asking!", mood:"smile"};
  if (/\b(i don'?t understand|what do you mean|say (it|that) again|repeat|slowly|pardon)\b/.test(x))
    return {reply:"No problem, let me say it again more slowly.", mood:"warm", joiner:""};
  const ask = x.match(/\bwhat (?:does|is) ["']?([a-z' -]{2,25}?)["']? mean\b/);
  if (ask){ const w = (cv.words || []).find(w => w[0] === ask[1].trim()); return {reply: w ? `"${w[0]}" means ${w[1]}.` : `Good question! "${ask[1].trim()}" is a word I can explain after our chat in your feedback.`, mood:"thinking"}; }
  const asking = /\?\s*$/.test(text) || (ASKING.test(x) && !/\bmy advice\b/.test(x));
  const st = cv.steps[C.step], answers = st && st.slot && st.slot.test(text) && !asking;
  if (aiAvailable() || answers || (st && st.slot && st.slot.test(text) && cv.id !== "any")) return null;   // role-play questions the script expects stay in the script   // a normal answer, or the AI answers it
  const adv = adviceFor(x); if (adv) return {reply:adv, mood:"warm"};
  if (/\?\s*$/.test(text) && /\b(you|your)\b/.test(x)) return {reply:"Good question! I'd say it depends, but I'm more curious about you.", mood:"thinking"};
  if (/\?\s*$/.test(text) || (ASKING.test(x) && !/\bmy advice\b/.test(x)))
    return {reply:"That's a great question! I'm the simple offline version, so I can only answer some questions. Turn on smart conversations on the Talk screen, or use the camp Hub, and I can answer anything.", mood:"thinking"};
  return null;
}
// Ask the Hub's AI for the partner's next line. If the Hub fails, keep the talk going simply on the phone.
let UNLOADING = false;
addEventListener("pagehide", () => { UNLOADING = true; }); addEventListener("pageshow", () => { UNLOADING = false; });
addEventListener("beforeunload", () => { UNLOADING = true; });
function aiLevelUp(){
  // the partner asks harder questions when the learner's last answers show a higher level
  const last = C.log.filter(x => x.who === "me" && !x.skip).slice(-3).map(x => x.text);
  if (last.length < 3 || (C.lvUps || 0) >= 2) return;
  const i = LEVELS.indexOf(C.lv); if (i < 0 || i >= LEVELS.length - 1) return;
  const q = rateCriteria({texts:last, mode:"write", target:45});
  const errs = last.reduce((a, x) => a + findMistakes(x, false).length, 0);
  if (LEVELS.indexOf(q.lv) > i && errs <= 1){ C.lv = LEVELS[i + 1]; C.lvUps = (C.lvUps || 0) + 1; toast(t("lvUp", {lv:C.lv})); }
}
async function aiReply(){
  const me = C, cv = convoById(C.id);
  if (C.ai) aiLevelUp();
  C.thinking = true; if (C.video){ setAv("nod", true); const last = C.log[C.log.length - 1]; if (last && FUNNY.test(last.text)) flashAv("laugh", 1600); else flashAv("thinking", 1800); } render(); scrollChat();
  let reply = null, note = null;
  try {
    const hist = C.log.filter(x => !x.skip).slice(-16).map(x => ({who:x.who, text:x.text}));
    const r = !HUB.ai && LAI.state === "ready" ? await localChat(cv.ai, C.lv, C.partner, C.topic, hist) : await hubPost("/api/chat", {scenario:cv.ai, level:C.lv, partner:C.partner, topic:C.topic || "", adult:!!(S.profile && S.profile.adult), history:hist}, 75000);
    reply = r && r.reply; if (r && r.care) me.care = true; me.mood = r && r.mood;
  } catch(e){ note = e.message === "busy" ? "hubBusy" : "hubLost"; }
  if (C !== me || UNLOADING) return;          // learner left or closed the app while waiting: resume will ask again
  C.thinking = false; if (C.video) setAv("nod", false);
  if (!reply){
    C.aiFails = (C.aiFails || 0) + 1; toast(t(note || "hubLost"));
    const fl = FOLLOW[C.lv] || FOLLOW.B1; reply = fl[C.aiFails % fl.length];
  } else C.aiFails = 0;
  partnerLine(reply, C.mood); C.mood = null; saveConvo(); render(); scrollChat();
}
// ---------- honest, answer-by-answer marking ----------
const STOP = new Set("i me my you your he she it we they a an the is am are was were be to of and or but so in on at for with yes no ok okay yeah yep fine good nice thanks thank please hi hello hey sure maybe not do does did have has had".split(" "));
const YESNO = /^\s*(yes|no|yeah|yep|ok|okay|sure|fine|good|maybe|i don'?t know|idk)[\s.!?]*$/i;
function hintExample(st){
  const h = st && st.hint ? st.hint[0] : "";
  const m = h.match(/(?:Try|Example|Say):\s*(.+)$/i);
  return m ? m[1].replace(/\s*\/\s*/g, " / ").trim() : "";
}
function reviewTurn(turn, cv, lv, prevText, extraFix){
  const text = turn.text.trim(), words = text.split(/\s+/).filter(Boolean), wc = words.length;
  const content = words.map(w => norm(w)).filter(w => w && !STOP.has(w));
  const target = MIN_WORDS[lv] || 13;
  const st = cv.steps && turn.step != null ? cv.steps[turn.step] : null;
  const allM = findMistakes(text, turn.how === "typed");
  const errs = allM.filter(m => m.key !== "capitals"), capErr = allM.length > errs.length;
  let fixed = text; allM.forEach(m => { if (m.orig === text) fixed = m.fixed; });
  if (extraFix){   // the AI teacher's fix, plus anything the phone's rules still find in it
    fixed = extraFix;
    for (let pass = 0; pass < 3; pass++){ const b4 = fixed; for (const r of ERR_RULES) fixed = fixed.replace(r.re, (...a) => r.fix(a)); if (fixed === b4) break; }
    if (turn.how === "typed") fixed = fixed.replace(/(^|\s)i(?=\s|'|$)/g, "$1I").replace(/^([a-z])/, c => c.toUpperCase());
  }
  const tips = [];
  // relevance: did it answer the question with real content?
  const relevant = content.length >= 1 && !(st && st.slot && !st.slot.test(text) && cv.id !== "any");
  const copied = st && hintExample(st) && norm(hintExample(st)).length > 8 && norm(text) === norm(hintExample(st)).replace(/ +/g, " ");
  const repeated = prevText && norm(prevText) === norm(text);
  if (YESNO.test(text)) tips.push({k:"rv_yesno"});
  else if (wc < target) tips.push({k:"rv_short", n:wc, m:target});
  if (!relevant && !YESNO.test(text)) tips.push({k:"rv_offq"});
  if (errs.length || extraFix) tips.push({k:"rv_gram"});
  else if (capErr) tips.push({k:"rv_caps"});
  if (lv !== "A1" && wc >= 4 && !/\b(because|so|but|when|if|although|which|that'?s why|for example)\b/i.test(text)) tips.push({k:"rv_reason"});
  if (copied) tips.push({k:"rv_copy"});
  if (repeated) tips.push({k:"rv_repeat"});
  // quality 0..1: length, relevance, grammar (never full marks unchecked), richness
  const lenQ = Math.min(1, wc / target);
  const relQ = YESNO.test(text) ? 0.15 : relevant ? 1 : 0.3;
  const gramQ = Math.max(0, (extraFix ? 0.55 : 1) - 0.5 * errs.length - (capErr ? 0.2 : 0)) * (turn.aiChecked ? 0.95 : 0.85);
  const richQ = lv === "A1" ? Math.min(1, content.length / 3) : Math.min(1, (/\b(because|so|but|when|if|although|which|for example)\b/i.test(text) ? 0.6 : 0) + Math.min(0.4, content.length / 10));
  let q = 0.3 * lenQ + 0.2 * relQ + 0.35 * gramQ + 0.15 * richQ;
  if (copied) q *= 0.6; if (repeated) q *= 0.3; if (YESNO.test(text)) q = Math.min(q, 0.25);
  const nE = errs.length + (extraFix && !errs.length ? 1 : 0) + (capErr ? 0.5 : 0);   // more mistakes, lower ceiling
  if (nE) q = Math.min(q, nE >= 3 ? 0.3 : nE >= 2 ? 0.45 : nE >= 1 ? 0.6 : 0.8);
  const ex = hintExample(st);
  return {q:text === "" ? "" : turn.q, said:text, fixed:fixed !== text ? fixed : "", tips, example:ex, quality:Math.round(q * 100)};
}
// =====================================================================================
// "How to get full marks": the same clear feedback in every part of the app.
//   1. what you said / wrote, with the mistakes marked
//   2. the corrected version, with the changes marked
//   3. exactly what to add or change for full marks
//   4. a full-marks model answer
// =====================================================================================
function fixText(text, typed){
  return String(text || "").split(/\n/).map(line => line.split(/(?<=[.!?])\s+/).map(sn => {
    const s0 = sn.trim(); if (!s0) return "";
    const m = findMistakes(s0, typed); let f = m.length ? m[0].fixed : s0;
    if (typed && /^[a-z]/.test(f)) f = f[0].toUpperCase() + f.slice(1);
    return f;
  }).filter(Boolean).join(" ")).join("\n");
}
// word-by-word comparison: "old" marks what was wrong or missing in the original, "new" marks what was added in the correction
function diffHTML(a, b, side){
  const tok = s => String(s || "").split(/([ \t\r\n]+)/).filter(x => x !== "");
  const A = tok(a), B = tok(b), key = w => w.toLowerCase().replace(/[^a-z0-9']/g, "");
  const n = A.length, m = B.length, L = Array.from({length:n + 1}, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, out = "";
  const same = (x, y) => x === y;
  while (i < n && j < m){
    if (same(A[i], B[j])){ out += esc(side === "old" ? A[i] : B[j]).replace(/\n/g, "<br>"); i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]){ if (side === "old" && A[i].trim()) out += `<del>${esc(A[i])}</del>`; else if (side === "old") out += esc(A[i]).replace(/\n/g, "<br>"); i++; }
    else { if (side === "new" && B[j].trim()) out += `<ins>${esc(B[j])}</ins>`; else if (side === "new") out += esc(B[j]).replace(/\n/g, "<br>"); j++; }
  }
  for (; i < n; i++) out += side === "old" ? (A[i].trim() ? `<del>${esc(A[i])}</del>` : esc(A[i])) : "";
  for (; j < m; j++) out += side === "new" ? (B[j].trim() ? `<ins>${esc(B[j])}</ins>` : esc(B[j])) : "";
  return out;
}
const BETTER_WORDS = {good:"useful, excellent, helpful", bad:"harmful, poor, difficult", big:"large, huge, significant", nice:"pleasant, friendly, enjoyable",
  "a lot of":"many, plenty of, a large number of", thing:"issue, point, item", very:"extremely, really, highly", happy:"glad, delighted, proud",
  important:"essential, vital, key", problem:"challenge, difficulty, issue", get:"receive, obtain, gain", say:"explain, mention, suggest", think:"believe, feel, consider", help:"support, assist"};
// concrete steps to full marks, from the scores, the points covered, the length and the mistakes
function fullMarksTodo(o){
  const out = [], rc = o.rc || {crit:[]}, crit = k => { const c = rc.crit.find(x => x.k === k); return c && c.pct != null ? c.pct : 100; };
  const text = o.text || "", nW = wordsOf(text).length, low = " " + norm(text) + " ";
  (o.pts || []).forEach((p, i) => { if (o.cov && !o.cov[i]) out.push(t("fm_point", {p:esc(p[0])})); });
  if (o.minW && nW < o.minW) out.push(t(o.mode === "speak" ? "fm_longerS" : "fm_longerW", {n:o.minW - nW, m:o.minW}));
  if (o.errs) out.push(t("fm_errs", {n:o.errs}));
  if (o.typedCaps) out.push(t("rv_caps"));
  const conns = (text.match(CONNECT_ALL) || []).length;
  if (crit("flow") < 85 || crit("org") < 85){
    if (conns < 3) out.push(t("fm_link"));
    if (o.mode === "write" && o.kind !== "short" && !/\n\s*\n/.test(text.trim()) && nW > 60) out.push(t("fm_paras"));
  }
  if (crit("gram") < 85 && !(text.match(COMPLEX) || []).length) out.push(t("fm_complex"));
  if (crit("words") < 85){
    const basic = Object.keys(BETTER_WORDS).filter(w => low.includes(" " + w + " ")).slice(0, 3);
    if (basic.length) out.push(t("fm_words", {list:basic.map(w => `<b>${w}</b> → ${BETTER_WORDS[w]}`).join("; ")}));
    else out.push(t("fm_words2"));
  }
  if (o.mode === "speak" && crit("clear") < 70) out.push(t("fm_clear"));
  (o.extra || []).forEach(x => out.push(x));
  if (!out.length) out.push(t("fm_full"));
  return out;
}
// ---------- the learner's own answer, revised for full marks ----------
// Keeps the learner's ideas and words: fixes every mistake, upgrades weak words, adds the parts that earn
// full marks (a reason, an example, missing points, greeting and closing, paragraphs, a conclusion).
// Anything only the learner can know is left as a coloured gap to fill. Nothing about their life is invented.
const SAFE_UP = [[/\bvery good\b/gi, "excellent"], [/\bvery bad\b/gi, "terrible"], [/\bvery big\b/gi, "huge"], [/\bvery small\b/gi, "tiny"],
  [/\bvery happy\b/gi, "delighted"], [/\bvery sad\b/gi, "heartbroken"], [/\bvery important\b/gi, "essential"], [/\bvery nice\b/gi, "lovely"],
  [/\bvery tired\b/gi, "exhausted"], [/\bvery hard\b/gi, "challenging"], [/\bvery interesting\b/gi, "fascinating"], [/\bvery hungry\b/gi, "starving"],
  [/\bvery cold\b/gi, "freezing"], [/\bvery hot\b/gi, "boiling"], [/\bvery beautiful\b/gi, "stunning"], [/\bvery angry\b/gi, "furious"], [/\bvery scared\b/gi, "terrified"]];
const slotW = s => "⟨" + s.replace(/ /g, " ") + "⟩";   // one block, so it stays together
function reviseText(text, o){
  o = o || {};
  let r = fixText(String(text || "").trim(), o.typed !== false);
  if (!r) return "";
  SAFE_UP.forEach(([re, w]) => { r = r.replace(re, m => /^V/.test(m) ? w[0].toUpperCase() + w.slice(1) : w); });
  // an opinion needs a reason
  if (!/\b(because|since|as a result|so that|therefore|due to)\b/i.test(r)){
    const sents = r.split(/(?<=[.!?])\s+/), k = sents.findIndex(x => /\b(i think|i believe|in my (opinion|view)|i like|i love|i prefer|i enjoy|should|i want|i admire|my favou?rite)\b/i.test(x));
    if (k >= 0){ sents[k] = sents[k].replace(/([.!?]?)$/, (m, p) => " because " + slotW("your reason") + (p || ".")); r = sents.join(" "); }
  }
  // an example makes longer answers complete
  if ((o.minW || 0) >= 40 && !/\b(for example|for instance|such as)\b/i.test(r)) r += " For example, " + slotW("a real example") + ".";
  // every point the task asked for
  (o.pts || []).forEach((p, i) => { if (o.cov && !o.cov[i]) r += " " + slotW("add: " + p[0]); });
  // essays: paragraphs and a conclusion
  if (o.kind === "essay"){
    r = r.replace(/\s+(However,|On the other hand,|In conclusion,|To sum up,|Overall,)/g, "\n\n$1");
    if (!/\b(in conclusion|to sum up|overall|on balance|to conclude)\b/i.test(r)) r += "\n\nIn conclusion, " + slotW("your opinion again in one sentence") + ".";
  }
  // emails and notes: greeting and closing
  if (o.kind === "email"){
    if (!/^\s*(dear|hi|hello)\b/i.test(r)) r = (o.informal ? "Hi " : "Dear ") + slotW("name") + ",\n\n" + r;
    if (!/\b(regards|faithfully|sincerely|best wishes|love|see you|thank you|thanks)\b[\s\S]{0,60}$/i.test(r)) r += "\n\n" + (o.informal ? "Best wishes," : "Yours sincerely,") + "\n" + (o.name || slotW("your name"));
  }
  // still too short: show where to say more
  const real = wordsOf(r.replace(/⟨[^⟩]*⟩/g, "")).length;
  if (o.minW && real < o.minW * 0.8) r += " " + slotW("one more sentence with a detail");
  return r;
}
const plainRevised = r => String(r || "").replace(/\s*⟨[^⟩]*⟩/g, "").replace(/\s+([.,])/g, "$1");
const slotsIn = html => html.replace(/⟨([^⟩]*)⟩/g, (m, x) => `<span class="slot">${x.replace(/ /g, " ")}</span>`);
// the camp Hub's AI teacher rewrites the whole answer (keeping the learner's ideas) when it is available
window.__revCache = window.__revCache || {};
function hubRevise(id, text, o){
  const key = (o.task || "") + "|" + text;
  const paint = rev => { const el = document.getElementById(id); if (!el) return;
    el.innerHTML = slotsIn(diffHTML(text, rev, "new")).replace(/\n/g, "<br>"); const lab = document.getElementById(id + "l"); if (lab) lab.innerHTML = "🏆 " + t("fmRevisedAI"); window.__fmModel = plainRevised(rev);
    const note = (window.__revNote || {})[key]; if (note && !document.getElementById(id + "n")) el.insertAdjacentHTML("beforebegin", `<p class="note small warnnote" id="${id}n">⚠️ ${esc(note)}</p>`); };
  if (window.__revCache[key]){ setTimeout(() => paint(window.__revCache[key]), 0); return; }
  if (!HUB.ai || !text || wordsOf(text).length < 3) return;
  hubPost("/api/revise", {text, task:o.task || "", level:o.level || "B1", missing:(o.pts || []).filter((p, i) => o.cov && !o.cov[i]).map(p => p[0]), kind:o.kind || ""}, 45000)
    .then(r => { if (r && typeof r.revised === "string" && r.revised.trim()){ const rev = r.revised.replace(/\[([^\]]{1,60})\]/g, (m, x) => slotW(x)); window.__revCache[key] = rev; window.__revNote = window.__revNote || {}; window.__revNote[key] = r.note || ""; paint(rev); } }).catch(() => {});
}
let fmSeq = 0;
function fullMarksCard(o){
  // o: {mode:"speak"|"write", text, typed, todo:[...], revise:{pts, cov, minW, kind, informal, task, level}, target (read aloud: the text to read)}
  const said = String(o.text || "").trim();
  if (o.target){   // read aloud: what you should have read
    window.__fmModel = o.target;
    return `<div class="card fm"><p class="q">🏁 ${t("fmTitle")}</p>
      <p class="fmlab">🗣️ ${t("fmYouSaid")}</p><div class="fmtext">${said ? diffHTML(said, o.target, "old") : "—"}</div>
      <p class="fmlab">🏆 ${t("fmShouldRead")}</p><div class="fmtext">${diffHTML(said, o.target, "new")}</div><button class="btn ghost" data-a="fmHear">🔊 ${t("play")}</button>
      <p class="fmlab">🎯 ${t("fmTodo")}</p><ul class="small fmtodo">${(o.todo || []).map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  }
  const rev = said ? reviseText(said, Object.assign({typed:o.typed}, o.revise || {})) : "";
  const id = "fmrev" + (++fmSeq);
  window.__fmModel = plainRevised(rev);
  if (said) setTimeout(() => hubRevise(id, said, o.revise || {}), 0);
  return `<div class="card fm"><p class="q">🏁 ${t("fmTitle")}</p>
    <p class="fmlab">${o.mode === "speak" ? "🗣️ " + t("fmYouSaid") : "✍️ " + t("fmYouWrote")}</p><div class="fmtext">${said ? diffHTML(said, fixText(said, o.typed), "old") : "—"}</div>
    ${said ? `<p class="fmlab" id="${id}l">🏆 ${t("fmRevised")}</p><div class="fmtext" id="${id}">${slotsIn(diffHTML(said, rev, "new")).replace(/\n/g, "<br>")}</div>
      <p class="small muted">${/⟨/.test(rev) ? t("fmRevHelp") : t("fmRevHelp2")}</p>${o.mode === "speak" ? `<button class="btn ghost" data-a="fmHear">🔊 ${t("play")}</button>` : ""}` : ""}
    <p class="fmlab">🎯 ${t("fmWhy")}</p><ul class="small fmtodo">${(o.todo || []).map(x => `<li>${x}</li>`).join("")}</ul>
  </div>`;
}
// a full-marks pattern for a conversation answer (when no AI teacher is available): the learner's own
// corrected words, plus the parts that earn full marks (a reason, an example), with gaps to fill
// ---------- Is the IDEA good, not only the grammar? ----------
// circular: the reason only repeats the question ("hard because it is hard to study")
// vague: an empty reason ("because it is good"); offtopic: nothing to do with the question; noreason: a "why" question with no reason
const IDEA_STOP = new Set("i you he she it we they me my your our their a an the is are am was were be been to of in on at for with and or but so because since as do does did not no yes yeah this that these those there here very really just also can could should would will think believe some people what why how when where who which young much many more most every day thing things make take get go good bad have has had need lot like want".split(" "));
const ideaWords = s => wordsOf(String(s || "").toLowerCase()).map(w => w.replace(/(ing|ed|es|s)$/, "")).filter(w => w.length > 2 && !IDEA_STOP.has(w));
const VAGUE_REASON = /^(it|that|this|they|\w+)?\s*(is|was|'s|are|were)?\s*(very |so |too |really )?(hard|difficult|easy|good|bad|nice|important|boring|fun|interesting|better|best|great|normal|necessary)( to \w+)?\s*$/i;
function ideaCheck(q, said, ideas){
  const text = String(said || "").trim().replace(/[.!?]+$/, ""); if (wordsOf(text).length < 3) return null;
  if (ideas && ideas.length){
    const pool = new Set(ideaWords(q).concat(...ideas.map(ideaWords)));
    if (!ideaWords(text).some(w => pool.has(w))) return {issue:"offtopic"};
  }
  const m = text.match(/^(.*?)\b(?:because|since|as)\b(.*)$/i);
  if (m){
    const claim = new Set(ideaWords(m[1]).concat(ideaWords(q))), reason = ideaWords(m[2]);
    if (VAGUE_REASON.test(m[2].trim()) || (reason.length && reason.length <= 3 && reason.filter(w => !claim.has(w)).length <= 1 && reason.some(w => claim.has(w))))
      return {issue:VAGUE_REASON.test(m[2].trim()) && !reason.some(w => claim.has(w)) ? "vague" : "circular", reason:m[2].trim()};
  } else if (/^\s*why\b|\bwhy\?/i.test(q || "") && !/\b(so|therefore|that's why|the reason)\b/i.test(text)) return {issue:"noreason"};
  return null;
}
function answerRevision(q, said, lv, typed, ideas){
  let text = modelAnswer(q, said, lv, typed);
  const chk = ideaCheck(q, said, ideas);
  if (!chk) return {text, issue:null};
  const good = ideas && ideas.length ? ideas.slice(0, 2).join(", and ") : null;
  if (chk.issue === "circular" || chk.issue === "vague"){
    // keep the learner's correct claim, replace the empty reason with a real one
    let claim = fixText(String(said).replace(/\s*\b(because|since|as)\b[\s\S]*$/i, ""), typed).replace(/[.!?]+\s*$/, "");
    if (wordsOf(claim).length < 2) claim = openerFromQuestion(q).replace(/\s*⟨[^⟩]*⟩/g, "").trim() || "I think so";
    text = `${claim} because ${good || "⟨a real reason, not just 'it is hard' or 'it is good'⟩"}.` + (LEVELS.indexOf(lv) >= 1 ? " For example, ⟨a real detail from your life⟩." : "");
  } else if (chk.issue === "noreason"){
    const claim = fixText(String(said), typed).replace(/[.!?]+\s*$/, "");
    text = `${claim} because ${good || "⟨your reason⟩"}.` + (LEVELS.indexOf(lv) >= 1 ? " For example, ⟨a real detail from your life⟩." : "");
  } else if (chk.issue === "offtopic"){
    const op = openerFromQuestion(q).replace(/\s*⟨[^⟩]*⟩/g, "").trim();
    text = good ? `${/^⟨|^$/.test(op) ? "I think" : op} because ${good}.` : "⟨Answer the question that was asked⟩.";
  }
  return {text:text.replace(/^\s*[a-z]/, c => c.toUpperCase()), issue:chk.issue, reason:chk.reason};
}
function modelAnswer(q, said, lv, typed){
  const yesno = YESNO.test(said || ""), lvI = LEVELS.indexOf(lv || "A2");
  let base = yesno || wordsOf(said || "").length < 2 ? openerFromQuestion(q || "") : fixText(said, typed).replace(/[.!?]+\s*$/, "");
  if (!yesno && wordsOf(said || "").length === 1 && /⟨[^⟩]*⟩/.test(base)) base = base.replace(/⟨[^⟩]*⟩/, String(said).trim().replace(/[.!?]+$/, ""));
  // a fragment ("because is good", "in camp") becomes a full sentence built on the question
  if (!yesno && /^(because|in|at|on|near|with|by|for|to)\b/i.test(base) && wordsOf(base).length < 8){
    const op = openerFromQuestion(q || ""), frag = base.replace(/^because\s+(is|was)\b/i, "because it $1");
    if (/^because\b/i.test(frag)) base = op.replace(/\s*⟨[^⟩]*⟩\s*/g, " ").trim() + " " + frag.charAt(0).toLowerCase() + frag.slice(1);
    else if (/\b(in|at|on|near|with|by|for|to) ⟨[^⟩]*⟩/.test(op)) base = op.replace(/\b(in|at|on|near|with|by|for|to) ⟨[^⟩]*⟩/, frag.charAt(0).toLowerCase() + frag.slice(1));
    else base = op.replace(/⟨[^⟩]*⟩/, frag);
  }
  const parts = [base], greet = /^(i'm doing well|i'm fine|hello|hi)\b/i.test(base);
  const opinion = /^\s*why\b/i.test(q || "") || /\b(like|love|prefer|enjoy|want|think|believe|chose|choose|favou?rite|best|hope)\b/i.test(base);
  if (greet) parts[0] += ". ⟨Ask them a question back, e.g. And you?⟩";
  else if (opinion && !/\b(because|since|so|as)\b/i.test(base)) parts[0] += " because ⟨your reason⟩";
  else if (!opinion && wordsOf(base).length < 10) parts[0] += ", and ⟨one more detail⟩";
  if (lvI >= 1 && opinion && !/\b(for example|for instance|such as)\b/i.test(base)) parts.push("For example, ⟨a real detail from your life⟩");
  if (lvI >= 3 && !/\b(however|although|but|on the other hand)\b/i.test(base)) parts.push("However, ⟨another side or a small problem⟩");
  return parts.map(x => x.replace(/^\s*[a-z]/, c => c.toUpperCase())).join(". ") + ".";
}
function openerFromQuestion(q){
  const s = q.trim();
  let m;
  if (/how are you|how is your day/i.test(s)) return "I'm doing well, thank you";
  if ((m = s.match(/why did you choose (?:this|the) (\w+)/i))) return `I chose this ${m[1]}`;
  if ((m = s.match(/what do you like (?:most )?about ([^?]+)\?/i))) return `What I like most about ${m[1]} is ⟨one thing⟩`;
  if ((m = s.match(/what(?:'s| is) your favou?rite ([^?]+)\?/i))) return `My favourite ${m[1]} is ⟨name it⟩`;
  if ((m = s.match(/where do you (\w+)/i))) return `I ${m[1]} in ⟨place⟩`;
  if ((m = s.match(/^why do you think (.+?)\?$/i))) return `I think ${m[1].replace(/\btheir\b/, "their")}`;
  if ((m = s.match(/^should (.+?) or (.+?) be responsible for (.+?)\? why\?$/i))) return `In my view, ${m[1]} should be responsible for ${m[3]}`;
  if ((m = s.match(/^is it more important (.+?) to have (.+?) or (.+?)\?/i))) return `I think it is more important ${m[1]} to have ${m[2]}`;
  if ((m = s.match(/do you (like|enjoy|have|play|want|know|think) ([^?]+)\?/i))) return `Yes, I ${m[1]} ${m[2]}`;
  if ((m = s.match(/when did you ([^?]+)\?/i))) return `I ${m[1]} ⟨when⟩`;
  if ((m = s.match(/what do you (\w+)/i))) return `I ${m[1]} ⟨your answer⟩`;
  if (/tell me (?:more |a little more )?about|can you tell me more|say more/i.test(s)) return "⟨Your main idea in a full sentence⟩";
  return "⟨Your answer in a full sentence⟩";
}
const slotHTML = s => esc(s).replace(/⟨([^⟩]*)⟩/g, '<span class="slot">$1</span>');

function analyzeConvo(extra){
  const cv = convoById(C.id); const mine = C.log.filter(x => x.who === "me" && !x.skip);
  const words = mine.flatMap(x => x.text.split(/\s+/).filter(Boolean));
  const lv0 = convLv(), lvMe = S.results ? myLevel() : lv0;
  const lv = LEVELS.indexOf(lvMe) > LEVELS.indexOf(lv0) ? lvMe : lv0;   // judge answers at the learner's real level
  const asked = cv.ai ? AI_GOAL : cv.steps.filter(s => !s.end).length;
  const answered = cv.ai ? Math.min(AI_GOAL, mine.filter(x => x.text.split(/\s+/).length >= 2).length) : Object.keys(C.slots).length;
  const avg = mine.length ? Math.round(words.length / mine.length * 10) / 10 : 0;
  const conns = [...new Set(mine.flatMap(x => (x.text.match(CONNECT_WORDS) || []).map(w => w.toLowerCase())))];
  const variety = words.length ? new Set(words.map(norm)).size / words.length : 0;
  const seen = new Set(); const mistakes = [];
  const perKey = {};
  mine.forEach(x => findMistakes(x.text, x.how === "typed").forEach(mk => {
    perKey[mk.key] = (perKey[mk.key] || 0) + 1;
    const same = mistakes.find(m => m.orig === mk.orig);
    if (same){ if (!same.why[0].includes(mk.why[0])) same.why = [same.why[0] + " " + mk.why[0], same.why[1] + " " + mk.why[1]]; return; }   // one sentence, all its reasons
    if (!seen.has(mk.orig) && perKey[mk.key] <= 2){ seen.add(mk.orig); mistakes.push(Object.assign({}, mk, {why:mk.why.slice()})); }
  }));
  if (extra) (extra.corrections || []).forEach(c => {   // the Hub's AI teacher: adds what the phone's rules missed
    const same = mistakes.find(m => m.orig === c.orig);
    if (same){   // same sentence: build one corrected sentence with both fixes
      let fixed = c.fixed; for (const r of ERR_RULES) fixed = fixed.replace(r.re, (...a) => r.fix(a));
      if (norm(fixed) !== norm(same.fixed)){ same.fixed = fixed; same.why = [same.why[0] + " " + c.why, same.why[1] + " " + c.why]; }
      return;
    }
    if (mistakes.length >= 5) return;
    mistakes.push({orig:c.orig, fixed:c.fixed, why:[c.why, c.why], key:"ai:" + c.why, ai:true});
  });
  const usedVoice = mine.some(x => x.how === "voice");
  const wpm = C.voiceMs ? Math.round(C.voiceWords / (C.voiceMs / 60000)) : null;
  const lowerText = norm(mine.map(x => x.text).join(" "));
  const newWords = (extra && extra.words && extra.words.length ? extra.words : cv.words).filter(w => !lowerText.includes(w[0]));
  const target = (MIN_WORDS[lv] || 13) + 2;
  const polite = /\b(please|thank|thanks|sorry|excuse)\b/i.test(mine.map(x => x.text).join(" "));
  const task = asked ? answered / asked : 0;
  const lenR = Math.min(1, avg / target);
  const errR = mine.length ? Math.min(1, mistakes.length / mine.length) : 1;
  const connR = lv === "A1" ? 1 : Math.min(1, conns.length / 3);
  // Score = average quality of the answers the conversation asked for (missing answers count as zero),
  // capped by how much the learner actually said, so short or empty talks can't score high.
  const aiFix = {}; if (extra) (extra.corrections || []).forEach(c => aiFix[c.orig] = c.fixed);
  const review = mine.map((x, i) => reviewTurn(Object.assign({}, x, {aiChecked:!!extra}), cv, lv, i ? mine[i - 1].text : "", aiFix[x.text]));
  // a full-marks version of every answer: from the AI teacher when available, otherwise a pattern built from the learner's own words
  const aiBetter = {}; if (extra) (extra.better || []).forEach(b => { if (b && b.orig && b.model) aiBetter[b.orig] = b.model; });
  review.forEach((v, i) => { const x = mine[i];
    const ar = answerRevision(x.q || v.q, x.text, lv, x.how === "typed", null);
    v.issue = ar.issue; v.issueReason = ar.reason;
    v.model = aiBetter[x.text] || (ar.issue ? ar.text : (v.example && !/\.\.\.|…/.test(v.example) && wordsOf(v.example).length >= 6 ? v.example : ar.text));
    if (ar.issue && v.quality > 50){ v.quality = 50; v.tips.push({k:"rv_idea"}); } });
  const qSum = review.reduce((a, r) => a + r.quality, 0);
  let score = Math.round(qSum / Math.max(asked, mine.length, 1));
  const cap = words.length < 15 ? 35 : words.length < 30 ? 55 : words.length < 60 ? 75 : 100;
  score = Math.min(score, cap);
  const strengths = [];
  if (task >= 0.9 && avg >= target * 0.8) strengths.push("s_task");
  if (avg >= target) strengths.push("s_long");
  if (conns.some(c => c !== "and")) strengths.push("s_conn");
  if (!mistakes.length && mine.length >= 3) strengths.push("s_clean");
  if (usedVoice) strengths.push("s_voice");
  if (polite) strengths.push("s_polite");
  if (variety >= 0.6 && words.length >= 30) strengths.push("s_variety");
  const goals = [];
  if (mistakes.length) goals.push({k:"g_fix", x:mistakes[0].why[L()]});
  if (avg < target) goals.push({k:"g_longer"});
  if (lv !== "A1" && conns.filter(c => c !== "and").length < 2) goals.push({k:"g_conn"});
  if (!usedVoice) goals.push({k:"g_speak"});
  if (C.hes >= 2) goals.push({k:"g_faster"});
  if (task < 0.7) goals.push({k:"g_task"});
  if (!goals.length) goals.push({k:"g_keep"});
  const camPct = C.video ? Math.min(100, Math.round(100 * (C.camSecs || 0) / Math.max(1, C.activeSecs || 0))) : null;
  const facePct = C.video && C.faceAPI && C.camSecs ? Math.round(100 * (C.faceSecs || 0) / C.camSecs) : null;
  if (C.video && camPct >= 70 && (facePct === null || facePct >= 70)) strengths.push("s_camera");
  if (C.video && (camPct < 50 || (facePct !== null && facePct < 60))) goals.splice(1, 0, {k:"g_camera"});
  // ---- Honest score = the level these answers actually show (same 0-100 scale as the level check).
  // Every mistake counts (not just the first two of a kind), simple answers can only show a simple
  // level, and a simple conversation cannot prove a high level.
  const errsAll = mine.reduce((a, x) => { const f = findMistakes(x.text, x.how === "typed"); const g = f.filter(m => m.key !== "capitals").length;
    return a + g + (f.length > g ? 0.3 : 0) + (!g && aiFix[x.text] && norm(aiFix[x.text]) !== norm(x.text) ? 1 : 0); }, 0);
  const rc = rateCriteria({texts:mine.map(x => x.text), mode:"speak", wpm, pauses:C.hes, conf:C.confN ? C.confSum / C.confN : null, mistakes:Math.round(errsAll)});
  const perAns = errsAll / Math.max(1, mine.length);
  const acc = Math.max(0.2, Math.min(1, 1 - 0.6 * perAns));
  const quality = Math.min(1, qSum / Math.max(asked, mine.length, 1) / 100);
  let lvScore = rc.pct * (0.3 + 0.7 * acc) * (0.55 + 0.45 * quality);
  const convIdx = LEVELS.indexOf(convLv());
  const ceiling = BANDS[Math.min(BANDS.length - 1, Math.max(0, convIdx) + 1)][2];   // at most one level above the conversation's level
  score = Math.round(Math.min(lvScore, ceiling, cap));
  const capped = lvScore > ceiling && ceiling < 100;
  rc.pct = score; rc.lv = levelOf(score);   // one overall number on the whole feedback screen
  return {id:cv.id, partner:C.partner, topic:C.topic || "", lv, rc, care:!!C.care, ai:!!cv.ai, aiChecked:!!extra, aiStrengths:extra ? extra.strengths || [] : [], tip:extra ? extra.tip || "" : "", date:new Date().toISOString().slice(0, 10), turns:mine.length, video:!!C.video, camPct, facePct, words:words.length, avg, target, conns, wpm, hes:C.hes, usedVoice,
    answered, asked, mistakes, newWords, strengths, goals:goals.slice(0, 2), score, review, log:C.log, errs:Math.round(errsAll), acc:Math.round(acc * 100), capped, convLv:convLv()};
}
async function finishConvo(){
  if (!C || C.ending) return;
  let extra = null;
  if (C.ai && HUB.ok){
    C.ending = true; stopConvListen(); camOff(); try { speechSynthesis.cancel(); } catch(e){}
    const me = C; S.screen = "fbWait"; render();
    try {
      const lines = C.log.filter(x => x.who === "me" && !x.skip).map(x => x.text);
      extra = await hubPost("/api/feedback", {level:C.lv, lines}, 90000);
    } catch(e){ extra = null; }
    if (C !== me) return;
  }
  const rep = analyzeConvo(extra);
  S.talkReports = [rep].concat(S.talkReports || []).slice(0, 5);
  const r = Object.assign({listen:0, read:0, write:0, speak:0}, S.results || {});
  const move = cur => rep.words < 25 ? cur : Math.max(0, Math.min(100, Math.round(cur + Math.max(-3, Math.min(3, (rep.score - cur) * 0.2)))));
  if (rep.usedVoice) r.speak = move(r.speak);
  if (rep.log.some(x => x.who === "me" && x.how === "typed")) r.write = move(r.write);
  camOff(); S.results = r; S.lastReport = 0;
  addMistakes(rep.mistakes, convoById(C.id, C.partner).title[L()]);
  C = null; S.convo = null; stopConvListen();
  earn(rep.answered >= 8 ? 20 : 15);
  go("feedback");
}
// Voice input for conversations
let convRec = null;
function stopConvListen(){ try { if (convRec) convRec.abort(); } catch(e){} convRec = null; if (C) C.listening = false; }
function convListen(){
  if (speechBlocked()){ C.mode = "typed"; C.voiceFail = true; render(); return; }
  const delay = Date.now() - C.lastPartnerAt - C.lastPartnerWords * 400;
  if (delay > 8000) C.hes++;
  try {
    const r = newRec(); convRec = r; r.continuous = true; r.interimResults = true;
    let txt = ""; const t0 = Date.now(); let lastHeard = 0;
    // sends by itself: after about 3 seconds of silence once you have spoken, or after 60 seconds
    const auto = setInterval(() => { if (convRec !== r || !C){ clearInterval(auto); return; }
      if ((lastHeard && Date.now() - lastHeard > 3000) || Date.now() - t0 > 60000){ clearInterval(auto); try { r.stop(); } catch(e){} } }, 400);
    r.onresult = e => { lastHeard = Date.now(); let im = "";
      for (let i = e.resultIndex; i < e.results.length; i++){ if (e.results[i].isFinal){ txt += e.results[i][0].transcript + " "; const cf = e.results[i][0].confidence; if (cf > 0){ C.confSum = (C.confSum || 0) + cf; C.confN = (C.confN || 0) + 1; } } else im += e.results[i][0].transcript; }
      const el = document.getElementById("convlive"); if (el) el.textContent = (txt + im).trim(); };
    r.onerror = () => { if (!C) return; setAv("nod", false); C.listening = false; C.mode = "typed"; C.voiceFail = true; render(); };
    r.onend = () => { if (!C || convRec !== r) return; setAv("nod", false); C.listening = false; convRec = null; if (txt.trim()) learnerSays(txt, "voice", Date.now() - t0); render(); scrollChat(); };
    r.start(); C.listening = true; if (C.video) setAv("nod", true); render();
  } catch(e){ C.mode = "typed"; C.voiceFail = true; render(); }
}
function scrollChat(){ const el = document.getElementById("chat"); if (el) el.scrollTop = el.scrollHeight; window.scrollTo(0, document.body.scrollHeight); }


// ---------- Video conversations: animated partner + learner camera ----------
const LOOKS = {
  meet:{skin:"#8D5524", shirt:"#F59E0B", hair:"puffs"},
  clinic:{skin:"#6B4226", shirt:"#5EB8AE", hair:"short", cap:true},
  interview:{skin:"#5C3A21", shirt:"#2F3A4A", hair:"crop", tie:true, glasses:true},
  "ai-free":{skin:"#7A4A2A", shirt:"#0F766E", hair:"crop"},
  "ai-market":{skin:"#8D5524", shirt:"#E76F51", hair:"short"},
  "ai-opinion":{skin:"#5C3A21", shirt:"#3B4A6B", hair:"crop", glasses:true}
};
// Conversation partners: Talia (a young woman) and Rowan (a young man), shown as realistic AI-made photos
// (prototype/partners/talia.jpg, rowan.jpg). Embedded so the app still works offline as one file.
const PARTNER_PHOTO = {f:"partners/talia.jpg", m:"partners/rowan.jpg"};   // small files, cached on the phone by sw.js
function avatarSVG(g){   // kept name: returns the partner's photo with speaking effects
  g = g === "m" ? "m" : "f";
  return `<span class="pwrap"><img class="pphoto" src="${PARTNER_PHOTO[g]}" alt="" draggable="false" decoding="async"><span class="talkwave" aria-hidden="true"><i></i><i></i><i></i><i></i></span></span>`;
}
let AV = {talking:false, smile:false, laugh:false, nod:false};
const avClass = () => Object.keys(AV).filter(k => AV[k]).join(" ");
function setAv(k, v){ AV[k] = v; const el = document.getElementById("av"); if (el) el.classList.toggle(k, v); }
const flashTimers = {};
function flashAv(k, ms){ setAv(k, true); clearTimeout(flashTimers[k]); flashTimers[k] = setTimeout(() => setAv(k, false), ms); }
setInterval(() => { const el = document.getElementById("av"); if (!el || AV.laugh) return; el.classList.add("blink"); setTimeout(() => el.classList.remove("blink"), 150); }, 3600);
const FUNNY = /\b(haha+|hehe|funny|joke|laugh|lol)\b|😂|😄/i;
const HAPPY = /!|\b(great|wonderful|nice|interesting|good luck|welcome|well done)\b/i;
function avatarSay(text, rate, mood){
  const words = text.split(/\s+/).length; let ended = false;
  const done = () => { if (ended) return; ended = true; setAv("talking", false); showMood(mood || moodOf(text), "after"); };
  setAv("talking", true);
  try {
    if (!("speechSynthesis" in window)) throw new Error("no tts");
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = rate; partnerVoice(u);
    u.onend = done; u.onerror = done; speechSynthesis.cancel(); speechSynthesis.speak(u);
    setTimeout(done, words * 450 / rate + 1500);   // safety net if the voice never ends
  } catch(e){ setTimeout(done, words * 380); }
}
// Learner camera: opt-in, shown only on screen, never recorded or saved
let camStream = null, faceTimer = null;
async function camOn(){
  try {
    camStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:"user", width:320, height:240}, audio:false});
    C.cam = true; C.camFail = false; startFaceWatch();
  } catch(e){ C.cam = false; C.camFail = true; toast(t("camNo")); }
  render();
}
function camOff(){ if (camStream){ camStream.getTracks().forEach(tr => tr.stop()); camStream = null; } if (C) C.cam = false; clearInterval(faceTimer); faceTimer = null; }
function attachCam(){ const v = document.getElementById("selfcam"); if (v && camStream && v.srcObject !== camStream){ v.srcObject = camStream; v.play().catch(() => {}); } }
function startFaceWatch(){
  clearInterval(faceTimer);
  let det = null; C.faceAPI = false;
  try { if ("FaceDetector" in window){ det = new FaceDetector({fastMode:true, maxDetectedFaces:1}); C.faceAPI = true; } } catch(e){ det = null; }
  let missing = 0;
  faceTimer = setInterval(async () => {
    if (!C || !C.cam) return;
    C.camSecs = (C.camSecs || 0) + 1;
    if (!det) return;
    const v = document.getElementById("selfcam");
    try {
      const faces = v && v.readyState >= 2 ? await det.detect(v) : [];
      if (faces.length){ C.faceSecs = (C.faceSecs || 0) + 1; missing = 0; }
      else if (++missing === 6 && !C.done){ partnerLine("I can't see you very well. Can you look at the camera?"); render(); }
    } catch(e){ det = null; C.faceAPI = false; }
  }, 1000);
}

setInterval(() => { if (C && S.screen === "convo") C.activeSecs = (C.activeSecs || 0) + 1; }, 1000);
let D = null; // mistake drill
// ---------- Pieces ----------
function topBar(opts){
  opts = opts || {};
  return `<div class="top">
    ${opts.back ? `<button class="iconbtn" data-a="${opts.back}" aria-label="${t("back")}">←</button>` : `<span class="toplogo" aria-label="SautiLearn">${APP_ICON}</span>`}
    <div class="title">${opts.title || ""}</div>
    <button class="iconbtn lang" data-a="toggleLang" aria-label="Language">${S.lang === "rw" ? "EN" : "RW"}</button>
  </div>`;
}
function instr(key){ return `<div class="instr"><span>${t(key)}</span><button class="say" data-a="sayInstr" data-v="${key}" aria-label="🔊">🔊</button></div>`; }
function bar(p){ return `<div class="bar"><i style="width:${Math.max(2,p)}%"></i></div>`; }
function bandsRow(p){ const lv = levelOf(p); return `<div class="bands">${BANDS.map(b=>`<div class="${b[0]===lv?"on":""}">${b[0]}<br>${b[1]}-${b[2]}</div>`).join("")}</div>`; }
function skillCards(){
  const r = scores();
  return `<div class="skills">${SK.map(k=>`<button class="skill" data-a="goProgress">
    <span class="ico">${SKI[k]}</span><span>${t(k)}</span>
    <span class="lv">${levelOf(r[k])} · ${r[k]}%</span>${bar(r[k])}</button>`).join("")}</div>`;
}
function nav(on){
  const it = [["home","🏠","goHome"],["learn","📘","openSkills"],["talk","💬","openTalk"],["progress","📈","goProgress"]];
  return `<nav class="nav">${it.map(x=>`<button class="${on===x[0]?"on":""}" data-a="${x[2]}"><b>${x[1]}</b>${t(x[0])}</button>`).join("")}</nav>`;
}
function speakUI(sentence, self){
  const micOK = !!(navigator.mediaDevices && window.MediaRecorder) && !Rec.failed;
  return `
    <button class="btn play" data-a="play" data-v="${esc(sentence)}">🔊 ${t("play")}</button>
    <div class="passage center">${esc(sentence)}</div>
    ${micOK ? `<button class="rec ${Rec.live?"live":""}" data-a="rec" aria-label="${t("record")}">${Rec.live?"⏹":"🎙️"}</button>
      <p class="center muted small">${Rec.live ? t("stop") : t("record")}</p>
      ${Rec.url ? `<button class="btn ghost" data-a="hearMe">▶ ${t("hearMe")}</button>` : ""}`
    : `<p class="note">${t("micNo")}</p>`}
    ${(Rec.url || !micOK) ? `<p class="q">${t("didAll")}</p>
      <div class="opts">${[["yes","sYes"],["some","sSome"],["no","sNo"]].map(o=>`<button class="opt ${self===o[0]?"on":""}" data-a="self" data-v="${o[0]}">${t(o[1])}</button>`).join("")}</div>` : ""}
    <p class="note">${t("autoNote")}</p>`;
}

// ---------- Screens ----------
const SCREENS = {
  lang(){
    return `<main>${inAppCard()}${installCard()}<div class="hero"><div class="applogo" aria-hidden="true">${APP_ICON}</div><div class="brandname">SautiLearn</div></div>
      <p class="q center">Hitamo ururimi · Choose your language</p>
      <button class="btn primary big" data-a="setLang" data-v="rw">🇷🇼 Ikinyarwanda</button>
      <button class="btn ghost big" data-a="setLang" data-v="en">🇬🇧 English</button></main>`;
  },
  profile(){
    const p = S.draft || {name:"", av:null};
    return topBar({back:"goLang"}) + `<main>
      <h2>${t("yourName")}</h2>
      <input type="text" id="name" maxlength="20" placeholder="${t("namePh")}" value="${esc(p.name)}" autocomplete="off">
      <p class="q">${t("pickPic")}</p>
      <div class="avatars">${AVATARS.map(a=>`<button class="av ${p.av===a?"on":""}" data-a="pickAv" data-v="${a}" aria-label="${a}">${a}</button>`).join("")}</div>
      </main><div class="foot"><button class="btn primary" data-a="saveProfile" ${p.name.trim() && p.av ? "" : "disabled"}>${t("cont")} →</button></div>`;
  },
  choice(){
    return topBar({back:"goProfile"}) + `<main>
      <div class="hero"><div class="logo" style="background:var(--sun)">🎯</div></div>
      <h2 class="center">${t("checkFirst")}</h2>
      <p class="muted center">${t("checkWhy")}</p></main>
      <div class="foot">
        <button class="btn primary big" data-a="testIntro">✅ ${t("yesTest")}</button>
        <button class="btn ghost" data-a="skipTest">${t("noA1")}</button>
        <p class="muted small center">${t("later")}</p></div>`;
  },
  testIntro(){
    return topBar({back:S.results ? "goProgress" : "goChoice", title:t("testIntro")}) + `<main>
      <div class="hero"><div class="logo">📝</div></div>
      <div class="card"><div class="opts">
        ${SK.map(k=>`<div class="row"><span style="font-size:28px">${SKI[k]}</span><b class="grow">${t(k)}</b><span class="muted small">${PER_SKILL[k]} · ⏱ ~${TEST_MIN[k]} min</span></div>`).join("")}
      </div></div><p class="note small">⏱ ${t("timeRule")}</p>
      <p><b>${t("testLen")}</b></p><p>${t("adapt")}</p><p class="note small">🔁 ${t("retakeNote")}</p><p>${t("noFail")}</p><p class="note">🤫 ${t("quiet")}</p></main>
      <div class="foot"><button class="btn primary big" data-a="startTest">${t("start")} →</button></div>`;
  },
  test(){
    const it = T.cur, skill = SK[T.si], n = T.done + 1;
    const optsHtml = () => `<div class="opts">${T.order.map(i=>`<button class="opt ${T.sel===i?"on":""}" data-a="tsel" data-v="${i}">${esc(it.opts[i])}</button>`).join("")}</div>`;
    let body = "";
    if (it.t === "lc") body = `<button class="btn play" data-a="tplay" ${T.plays >= 2 ? "disabled" : ""}>🔊 ${t(T.plays ? "playAgain" : "play")}</button><p class="muted small center">${t("playsLeft",{n:2 - T.plays})}</p><p class="q">${esc(it.q)}</p>${optsHtml()}`;
    else if (it.t === "rc") body = `<div class="passage">${esc(it.text)}</div><p class="q">${esc(it.q)}</p>${optsHtml()}`;
    else if (it.t === "dict"){
      const left = 2 - T.plays;
      body = `<button class="btn play" data-a="tplay" ${left<=0?"disabled":""}>🔊 ${t("play")}</button>
        <p class="muted small center">${t("playsLeft",{n:left})}</p>
        <input type="text" data-in="typed" placeholder="${t("typeHere")}" value="${esc(T.typed)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`;
    }
    else if (it.t === "ctest"){
      let bi = 0;
      body = `<div class="passage ctext">${ctParts(it.text).map(p => {
        if (p.txt !== undefined) return esc(p.txt);
        const i = bi++;
        return `${esc(p.shown)}<input class="ct" data-ct="${i}" value="${esc(T.ct[i]||"")}" style="width:${p.miss.length + 1.5}ch" maxlength="${p.miss.length + 3}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(p.shown)}">`;
      }).join("")}</div>`;
    }
    else if (it.t === "words") body = `<div class="words">${T.order.map(i=>`<button class="word ${T.multi.includes(i)?"on":""}" data-a="tmulti" data-v="${i}">${esc(it.opts[i])}</button>`).join("")}</div>`;
    else if (it.t === "build") body = `<div class="words answerline">${T.picked.map((wi,pos)=>`<button class="word" data-a="tunpick" data-v="${pos}">${esc(it.words[wi])}</button>`).join("")}</div>
        <div class="words">${T.pool.map((wi,k)=>T.picked.includes(wi) ? "" : `<button class="word" data-a="tpick" data-v="${wi}">${esc(it.words[wi])}</button>`).join("")}</div>`;
    else if (it.t === "fix") body = `<div class="passage">${esc(it.wrong)}</div><textarea data-in="typed" autocapitalize="sentences" autocorrect="off" spellcheck="false">${esc(T.typed)}</textarea>`;
    else if (it.t === "free"){
      const wc = T.typed.trim().split(/\s+/).filter(Boolean).length;
      body = `<p class="q">${esc(it.prompt)}</p><p class="muted small">${t("aim",{n:it.target})}</p>
        <textarea data-in="typed" placeholder="${t("typeHere")}" autocorrect="off" spellcheck="false">${esc(T.typed)}</textarea><p class="wc" id="wc">${t("wordsN",{n:wc})}</p>`;
    }
    else body = speakTestUI(it);
    return topBar({back:"askLeave", title:t("of",{a:n,b:TOTAL_Q})}) + `<main>
      ${bar(n/TOTAL_Q*100)}
      <div class="row"><span class="chip">${SKI[skill]} ${t(skill)}</span><span class="grow"></span>${T.secEnd ? clockHTML("tclock", T.secEnd) : ""}</div>
      ${instr("it_"+it.t)}${body}</main>
      <div class="foot"><button class="btn primary" data-a="testNext" ${canGoT()?"":"disabled"}>${t("next")} →</button></div>`;
  },
  results(){
    const r = scores(), o = overall(), D = S.detail || {};
    const cards = `<div class="skills">${SK.map(k=>{ const d = D[k]; return `<div class="skill">
      <span class="ico">${SKI[k]}</span><span>${t(k)}</span>
      <span class="lv">${levelOf(r[k])} · ${r[k]}%</span>${bar(r[k])}
      ${d ? `<span class="rangeTxt">${t("range",{a:d.lo,b:d.hi})}</span>` : ""}
      ${d && d.self ? `<span class="rangeTxt">⚠ ${t("estimated")}</span>` : ""}</div>`; }).join("")}</div>`;
    const report = SK.map(k => { const d = D[k]; if (!d) return "";
      return `<div class="card"><p class="q">${SKI[k]} ${t(k)}</p>
        ${d.strong.length ? `<p class="small muted">${t("strong")}</p><div class="tags">${d.strong.map(x=>`<span class="tag">✓ ${esc(tagName(x))}</span>`).join("")}</div>` : ""}
        ${d.focus.length ? `<p class="small muted" style="margin-top:8px">${t("focus")}</p><div class="tags">${d.focus.map(x=>`<span class="tag f">→ ${esc(tagName(x))}</span>`).join("")}</div>` : ""}
      </div>`; }).join("");
    return topBar({back:"goHome", title:t("results")}) + `<main>${integNote()}
      <div class="overall"><span>${t("overall")}</span><span class="num">${levelOf(o)} · ${o}%</span>${bar(o)}</div>
      ${bandsRow(o)}<p class="muted small">${t("bandsNote")}</p>
      ${cards}
      <div class="card"><p class="q">🧭 ${t("plan")}</p><p>${planText()}</p></div>
      ${report}${readinessCard()}
      <button class="btn ghost" data-a="testIntro">🔁 ${t("retakeNew")}</button></main>
      <div class="foot">
        ${S.review ? `<button class="btn ghost" data-a="goReview">📋 ${t("review")}</button>` : ""}
        <button class="btn primary big" data-a="goHome">${t("startLearn")} →</button></div>`;
  },
  review(){
    const items = S.review || [];
    return topBar({back:"goResults", title:t("review")}) + `<main>${items.map(r => {
      const it = r.it || BANK[r.id]; if (!it) return "";
      const m = r.s >= 0.8 ? ["good","✓",t("rvGood")] : r.s >= 0.4 ? ["mid","◐",t("rvMid")] : ["no","→",t("rvNo")];
      return `<div class="card"><div class="row"><span class="chip">${SKI[it.sk]} ${it.lv}</span><span class="grow"></span><span class="mark ${m[0]}">${m[1]} ${m[2]}</span></div>
        <p class="q" style="margin-top:10px">${esc(qText(it))}</p>
        ${(() => { const ans = String(r.ans || "").trim(), open = it.t === "free" || it.t === "describe", textual = /^(dict|fix|repeat|aloud|build)$/.test(it.t) && ans && !/^\(/.test(ans);
          if (open && ans && !/^\(/.test(ans)){ const f = fixText(ans, it.sk !== "speak"); return `<p class="fmlab">${t("fmYouWrote")}</p><div class="fmtext">${diffHTML(ans, f, "old")}</div>
            ${norm(f) !== norm(ans) ? `<p class="fmlab">✏️ ${t("fmCorrected")}</p><div class="fmtext">${diffHTML(ans, f, "new")}</div>` : `<p class="small">✅ ${t("fmNoErr")}</p>`}
            <p class="fmlab">🏆 ${t("fmRevised")}</p><div class="fmtext">${slotsIn(diffHTML(ans, reviseText(ans, {typed:it.sk !== "speak", minW:it.target || 20}), "new"))}</div><p class="small muted">${t("fmRevHelp")}</p>`; }
          if (textual && r.s < 0.999){ const c = correctText(it); return `<p class="fmlab">${t("yourAns")}</p><div class="fmtext">${diffHTML(ans, c, "old")}</div><p class="fmlab">✅ ${t("correct")}</p><div class="fmtext">${diffHTML(ans, c, "new")}</div>`; }
          return `<p class="small muted" style="margin-top:8px">${t("yourAns")}</p><p>${esc(r.ans || "—")}</p>
            <p class="small muted" style="margin-top:8px">${open ? t("model") : t("correct")}</p><p>${esc(correctText(it))}</p>`; })()}</div>`;
    }).join("")}</main><div class="foot"><button class="btn primary" data-a="goResults">${t("back")}</button></div>`;
  },
  home(){
    const o = overall(), p = S.profile;
    return topBar({title:`${p.av} ${esc(p.name)}`}) + `<main>
      <h2>${t("hello",{name:esc(p.name)})}</h2>
      ${inAppCard()}${installCard()}${speakOffCard()}
      ${habitCard()}
      <div class="overall"><span>${t("overall")}</span><span class="num">${levelOf(o)} · ${o}%</span>${bar(o)}</div>
      <div class="card"><p class="muted small">${t("today")}</p><p class="q">${t("lessonName")}</p><p class="muted small">⏱ ${t("mins")}</p></div>
      <button class="btn sunbtn big" data-a="startLesson">▶ ${t("cont")}</button>
      <button class="convcard" data-a="openTalk"><span class="face">💬</span><span class="grow"><b class="ctitle">${t("talkTitle")}</b><span class="muted small">${t("talkHome")}</span></span><span class="go">›</span></button>
      <div class="skgrid mini4">${SK.map(k => `<button class="skbtn sk-${k}" data-a="prxOpen" data-v="${k}"><span class="skic">${SKI[k]}</span><b>${t(k)}</b></button>`).join("")}</div>
      ${(S.mk || []).length ? `<button class="convcard" data-a="openReview"><span class="face">🔁</span><span class="grow"><b class="ctitle">${t("reviewTitle")}</b><span class="muted small">${dueMistakes().length ? t("reviewDue",{n:dueMistakes().length}) : t("reviewNone")}</span></span><span class="go">›</span></button>` : ""}
      <button class="convcard" data-a="openExam"><span class="face">🎓</span><span class="grow"><b class="ctitle">${t("examTitle")}</b><span class="muted small">${t("examHome")}</span></span><span class="go">›</span></button>
      ${skillCards()}</main>${nav("home")}`;
  },
  lesson(){
    const a = LESSON[Ls.i];
    let body = "";
    if (a.kind === "choice"){
      body += a.audio ? `<button class="btn play" data-a="play" data-v="${esc(a.audio)}">🔊 ${t("play")}</button>` : "";
      body += a.text ? `<div class="passage center" style="font-size:24px;font-weight:700">${esc(a.text)}</div>` : "";
      body += `<div class="opts">${a.opts.map((o,i)=>`<button class="opt ${Ls.sel===i?"on":""}" data-a="lsel" data-v="${i}" ${Ls.fb?"disabled":""}>${esc(o)}</button>`).join("")}</div>`;
    } else if (a.kind === "order"){
      body += `<div class="words answerline">${Ls.picked.map((wi,pos)=>`<button class="word" data-a="unpick" data-v="${pos}" ${Ls.fb?"disabled":""}>${esc(a.words[wi])}</button>`).join("")}</div>
        <div class="words">${Ls.pool.filter(wi=>!Ls.picked.includes(wi)).map(wi=>`<button class="word" data-a="pick" data-v="${wi}" ${Ls.fb?"disabled":""}>${esc(a.words[wi])}</button>`).join("")}</div>`;
    } else body += speakUI(a.say.replace("{name}", S.profile.name), Ls.self);
    const ready = a.kind === "choice" ? Ls.sel !== null : a.kind === "order" ? Ls.picked.length === a.words.length : Ls.self !== null;
    let foot;
    if (!Ls.fb) foot = `<div class="foot"><button class="btn primary" data-a="lcheck" ${ready?"":"disabled"}>${t("check")}</button></div>`;
    else if (Ls.fb === "good") foot = `<div class="fb good"><span class="msg">🎉 ${t("good")}</span><button class="btn primary" data-a="lnext">${t("cont")} →</button></div>`;
    else if (Ls.fb === "almost") foot = `<div class="fb almost"><span class="msg">💪 ${t("almost")}</span><button class="btn sunbtn" data-a="lretry">${t("tryAgain")}</button></div>`;
    else foot = `<div class="fb almost"><span class="msg">💡 ${t("answerIs")}</span><p class="q">${esc(lessonAnswerText(a))}</p><button class="btn primary" data-a="lnext">${t("cont")} →</button></div>`;
    return topBar({back:"goHome", title:t("of",{a:Ls.i+1,b:LESSON.length})}) + `<main>${bar((Ls.i)/LESSON.length*100)}${instr(a.instr)}${body}</main>${foot}`;
  },
  done(){
    const o = overall();
    return topBar({}) + `<main><div class="confetti">🎉</div><h2 class="center">${t("done")}</h2>
      <p class="center muted">${t("doneTxt")}</p>
      <div class="overall"><span>${t("overall")}</span><span class="num">${levelOf(o)} · ${o}%</span>${bar(o)}</div>
      ${skillCards()}</main><div class="foot"><button class="btn primary big" data-a="goHome">${t("cont")} →</button></div>`;
  },
  talk(){
    const resume = S.convo && !S.convo.done ? convoById(S.convo.id) : null;
    const reps = S.talkReports || [];
    return topBar({title:t("talk")}) + `<main>
      <h2>${t("talkTitle")}</h2><p class="muted">${t("talkIntro")}</p>
      <p class="q">${t("pickPartner")}</p>
      <div class="partners">${["f","m"].map(g => `<button class="partner ${ (S.partner || "f") === g ? "on" : ""}" data-a="setPartner" data-v="${g}" aria-pressed="${(S.partner || "f") === g}">
        <span class="pface">${avatarSVG(g)}</span><b>${PARTNERS[g].name}</b><span class="muted small">${PARTNERS[g].label[L()]}</span></button>`).join("")}</div>
      <button class="btn ghost" data-a="openVoices">🔊 ${t("voiceBtn",{name:PARTNERS[S.partner || "f"].name})}</button>
      ${resume ? `<button class="btn sunbtn big" data-a="resumeConvo">▶ ${t("resume")}<br><span class="small">${resume.icon} ${resume.title[L()]}</span></button>` : ""}
      ${smartCard()}
      ${aiAvailable() ? `<p class="q">✨ ${t("aiTitle")}</p><p class="muted small">${t("aiIntro",{lv:myLevel()})}</p>
        ${AI_CONVOS.filter(c => LEVELS.indexOf(c.lv) <= Math.max(LEVELS.indexOf(myLevel()), 1) && !(c.adult && S.profile && S.profile.adult === false)).map(c => convoById(c.id)).map(c=>`<button class="convcard aicard" data-a="chooseMode" data-v="${c.id}">
          <span class="face">${c.face}</span>
          <span class="grow"><span class="chip">🤖 ${t("aiOpen")}</span><b class="ctitle">${c.icon} ${c.title[L()]}</b><span class="muted small">${c.role[L()]}</span></span>
          <span class="go">›</span></button>`).join("")}<p class="q">📘 ${t("guidedTitle")}</p>`
        : `<p class="note small">📶 ${t("aiNeedHub")}</p>`}
      ${CONVOS.filter(c => !(c.adult && S.profile && S.profile.adult === false)).map(c => convoById(c.id)).map(c=>`<button class="convcard" data-a="chooseMode" data-v="${c.id}">
        <span class="face">${c.face}</span>
        <span class="grow"><span class="chip">${c.lv}+</span><b class="ctitle">${c.icon} ${c.title[L()]}</b><span class="muted small">${c.role[L()]}</span><span class="muted small">⏱ ${t("mins10")}</span></span>
        <span class="go">›</span></button>`).join("")}
      ${reps.length ? `<p class="q">${t("pastReports")}</p>${reps.map((r,i)=>{ const c = convoById(r.id); return `<button class="convcard small" data-a="viewReport" data-v="${i}"><span class="face">${c.icon}</span><span class="grow"><b>${c.title[L()]}</b><span class="muted small">${r.date} · ${t("convScore")}: ${r.score}%</span></span><span class="go">›</span></button>`; }).join("")}` : ""}
      </main>${nav("talk")}`;
  },
  convo(){
    const cv = convoById(C.id);
    const bubbles = C.log.map((m,i) => m.who === "them"
      ? `<div class="msg them"><span class="face sm">${cv.face}</span><div class="bub">${esc(m.text)}<div class="bubtools"><button class="mini" data-a="playLine" data-v="${i}" aria-label="🔊">🔊</button><button class="mini" data-a="reportLine" aria-label="${t("report")}">⚑</button></div></div></div>`
      : `<div class="msg me"><div class="bub">${m.how==="voice"?"🎙️ ":""}${esc(m.text)}</div></div>`).join("");
    const st = cv.steps[C.step];
    let input = "";
    if (C.done) input = `<div class="foot"><p class="center"><b>🎉 ${t("convDone")}</b></p><button class="btn primary big" data-a="convEnd">${t("seeFb")} →</button></div>`;
    else {
      const voiceOK = !speechBlocked() && !C.voiceFail;
      input = `<div class="composer">
        ${C.voiceFail ? `<p class="note small">${micHelp() ? micHelp() + " " + t("kbMic") : t("micToType")}</p>` : ""}
        ${C.partner === "m" && !hasMaleVoice() && !S.hideMaleNote ? `<p class="note small">🔈 ${t("noMaleNote")} <button class="linkbtn small" data-a="hideMaleNote">✕</button></p>` : ""}
        ${C.video ? `<button class="btn ghost camtoggle" data-a="camToggle">📷 ${C.cam ? t("camOffBtn") : t("camOnBtn")}</button>` : ""}
        ${C.showHint ? `<p class="note">💡 ${esc(st.hint ? st.hint[L()] : t("aiHint"))}</p>` : ""}
        ${C.ai ? `<p class="center muted small">${t("turnsN",{n:Math.min(AI_GOAL, C.log.filter(x => x.who === "me" && !x.skip).length), m:AI_GOAL})}</p>` : ""}
        ${C.thinking ? `<p class="center thinking">💭 ${t("thinking",{who:esc(cv.who)})}<span class="dots"><i></i><i></i><i></i></span></p>`
        : (C.mode === "voice" && voiceOK)
          ? `<div class="row"><button class="iconbtn ghostbtn" data-a="convHint" aria-label="${t("hint")}">💡</button>
             <button class="rec ${C.listening?"live":""}" data-a="convMic" aria-label="${t("tapMic")}">${C.listening?"⏹":"🎙️"}</button>
             <button class="iconbtn ghostbtn" data-a="convType" aria-label="${t("typeMsg")}">⌨️</button></div>
             <p class="center muted small">${C.listening ? t("listeningNow") + (C.handsFree ? " · " + t("autoSendConv") : "") : C.handsFree ? t("handsFreeOn") : t("tapMic")}</p>${C.listening ? `<p class="livetext" id="convlive"></p>` : ""}`
          : `<div class="row"><button class="iconbtn ghostbtn" data-a="convHint" aria-label="${t("hint")}">💡</button>
             <input type="text" id="cin" placeholder="${t("typeMsg")}" autocomplete="off" autocorrect="off" spellcheck="false" class="grow">
             <button class="iconbtn sendbtn" data-a="convSend" aria-label="${t("send")}">➤</button>
             ${voiceOK ? `<button class="iconbtn ghostbtn" data-a="convVoice" aria-label="${t("tapMic")}">🎙️</button>` : ""}</div>`}
        <button class="linkbtn" data-a="convEnd">${t("endTalk")}</button></div>`;
    }
    if (C.video){
      const lastThemI = C.log.map(x => x.who).lastIndexOf("them"), lastMe = C.log.filter(x => x.who === "me").slice(-1)[0];
      return topBar({back:"convPause", title:`🎥 ${esc(cv.who)}`}) + `<main class="vmain">
        <div class="stage"><span class="aibadge">🤖 ${esc(cv.who)} · ${t("aiPartner")}</span>
          <div id="av" class="vav ${avClass()}">${avatarSVG(C.partner)}</div>
          <div class="pip">${C.cam ? `<video id="selfcam" autoplay playsinline muted></video>` : `<span>${S.profile ? S.profile.av : "🙂"}<br>${t("camOffLbl")}</span>`}</div>
        </div>
        ${lastThemI >= 0 ? `<div class="subs"><span>${esc(C.log[lastThemI].text)}</span><button class="mini" data-a="playLine" data-v="${lastThemI}" aria-label="🔊">🔊</button></div>` : ""}
        ${lastMe ? `<p class="melast">${lastMe.how === "voice" ? "🎙️ " : ""}${esc(lastMe.text)}</p>` : ""}
        ${!C.cam ? `<p class="muted small center">🔒 ${t("camNote")}</p>` : ""}
      </main>${input}`;
    }
    return topBar({back:"convPause", title:esc(cv.who)}) + `<main class="chat" id="chat">
      <p class="note small">${cv.icon} ${cv.role[L()]}</p>${bubbles}${C.thinking ? `<div class="msg them"><span class="face sm">${cv.face}</span><div class="bub"><span class="dots"><i></i><i></i><i></i></span></div></div>` : ""}</main>${input}`;
  },
  feedback(){
    const r = (S.talkReports || [])[S.lastReport || 0]; if (!r) return SCREENS.talk();
    const cv = convoById(r.id, r.partner);
    return topBar({back:"openTalk", title:t("fbTitle")}) + `<main>
      <div class="overall"><span>${cv.icon} ${cv.title[L()]}</span><span class="small">${t("convScore")}</span><span class="num">${levelOf(r.score)} · ${r.score}%</span>${bar(r.score)}
        <span class="small">${t("answers",{n:r.turns})} · ${t("wordsN",{n:r.words})} · ${r.answered}/${r.asked} ✓${r.errs != null ? " · " + t("errsN",{n:r.errs, a:r.acc}) : ""}</span></div>
      ${r.errs != null ? `<p class="small muted">${t("scoreHow")}</p>` : ""}
      ${r.capped ? `<p class="note small">🔒 ${t("cappedNote",{lv:r.convLv, max:levelOf(r.score)})}</p>` : ""}
      <p class="muted small">${t("evidence")}${r.aiChecked ? " 🤖 " + t("aiChecked") : ""}</p>
      ${integNote()}
      ${r.strengths.length || (r.aiStrengths||[]).length ? `<div class="card"><p class="q">🌟 ${t("didWell")}</p><div class="tags">${r.strengths.map(k=>`<span class="tag">✓ ${t(k)}</span>`).join("")}${(r.aiStrengths||[]).map(x=>`<span class="tag">✓ ${esc(x)}</span>`).join("")}</div></div>` : ""}
      ${r.review && r.review.length ? `<div class="card"><p class="q">🗣️ ${t("byAnswer")}</p>${r.review.slice(0, 12).map(v => `<div class="mk rv ${v.quality >= 70 ? "ok" : v.quality >= 45 ? "mid" : "weak"}">
          ${v.q ? `<p class="muted small">${esc(cv.who)}: ${esc(v.q)}</p>` : ""}
          <p><span class="qbadge">${v.quality >= 70 ? "✓" : v.quality >= 45 ? "~" : "✗"} ${v.quality}%</span> ${t("youSaid")}: <b>${esc(v.said)}</b></p>
          ${v.fixed ? `<p class="small">✏️ ${t("sayInstead")} <b>${esc(v.fixed)}</b></p>` : ""}
          ${v.tips.length ? `<ul class="small">${v.tips.map(tp => `<li>${t(tp.k, {n:tp.n, m:tp.m})}</li>`).join("")}</ul>` : `<p class="small">👍 ${t("rv_good")}</p>`}
          ${v.issue ? `<p class="note small warnnote">⚠️ ${t("idea_" + v.issue, {r:esc(v.issueReason || "")})}</p>` : ""}
          ${v.quality < 90 && (v.model || v.example) ? `<div class="fmconv"><p class="small">🏆 <b>${t("fmConv")}</b></p><p class="fmtext small">${slotHTML(v.model || v.example)}</p>${/⟨/.test(v.model || "") ? `<p class="small muted">${t("fmSlots")}</p>` : ""}</div>` : ""}</div>`).join("")}</div>` : ""}
      ${r.rc ? critBlock(r.rc) : ""}
      <div class="card"><p class="q">🛠️ ${t("toFix")}</p>
        ${r.mistakes.length ? r.mistakes.map((m,i)=>`<div class="mk"><p class="muted small">${t("yourAns")}</p><p>${esc(m.orig)}</p>
          <p class="muted small">${t("better")}</p><p><b>${esc(m.fixed)}</b></p><p class="small">💡 ${esc(m.why[L()])}</p>
          <button class="btn ghost" data-a="drillStart" data-v="${i}">✍️ ${t("practise")}</button></div>`).join("") : `<p>${t("noMistakes")}</p>`}
      </div>
      ${r.newWords.length ? `<div class="card"><p class="q">📚 ${t("newWords")}</p>${r.newWords.map(w=>`<div class="row wordrow"><button class="mini" data-a="play" data-v="${esc(w[0])}">🔊</button><span class="grow"><b>${esc(w[0])}</b> <span class="muted small">— ${esc(w[1])}</span></span></div>`).join("")}</div>` : ""}
      <div class="card"><p class="q">🗣️ ${t("fluency")}</p>
        ${r.usedVoice && r.wpm ? `<p>${t("wpm",{n:r.wpm})}</p><p>${t("hes",{n:r.hes})}</p>` : `<p>${t("typedOnly")}</p>`}
        <p>${t("avgLen",{n:r.avg,m:r.target})}</p></div>
      ${r.video ? `<div class="card"><p class="q">🎥 ${t("videoFb")}</p><p>${t("camPct",{n:r.camPct})}</p>
        ${r.facePct !== null && r.facePct !== undefined ? `<p>${t("facePct",{n:r.facePct})}</p>` : `<p class="muted small">${t("faceNote")}</p>`}
        <p class="small">💡 ${t("bodyTip")}</p></div>` : ""}
      ${r.care ? `<div class="card carecard"><p>💛 ${t("careNote")}</p></div>` : ""}
      <div class="card"><p class="q">🎯 ${t("goals")}</p><ol class="goals">${r.goals.map(g=>`<li>${t(g.k,{x:esc(g.x||"")})}</li>`).join("")}</ol>${r.tip ? `<p class="small">💡 <b>${t("tipLbl")}:</b> ${esc(r.tip)}</p>` : ""}</div>
      <details class="card"><summary class="q">💬 ${t("transcript")}</summary>${r.log.map(m=>`<p class="${m.who==="me"?"tme":"tthem"}"><b>${m.who==="me"?esc(S.profile?S.profile.name:"Me"):esc(cv.who)}:</b> ${esc(m.text)}</p>`).join("")}</details>
      </main><div class="foot"><button class="btn ghost" data-a="chooseMode" data-v="${r.id}">🔁 ${t("talkAgain")}</button><button class="btn primary" data-a="openTalk">${t("done2")}</button></div>`;
  },
  fbWait(){
    return topBar({}) + `<main class="center"><div class="confetti">📝</div><h2>${t("fbWait")}</h2><p class="muted">${t("fbWaitTxt")}</p><p class="thinking"><span class="dots"><i></i><i></i><i></i></span></p></main>`;
  },
  drill(){
    const m = D.mk; let foot;
    if (!D.fb) foot = `<div class="foot"><button class="btn primary" data-a="drillCheck">${t("check")}</button></div>`;
    else if (D.fb === "good") foot = `<div class="fb good"><span class="msg">🎉 ${t("good")}</span><button class="btn primary" data-a="drillBack">${t("cont")} →</button></div>`;
    else foot = `<div class="fb almost"><span class="msg">💪 ${t("almost")}</span><p>${t("better")} <b>${esc(m.fixed)}</b></p><button class="btn sunbtn" data-a="drillRetry">${t("tryAgain")}</button></div>`;
    return topBar({back:"drillBack", title:t("practise")}) + `<main>
      <p class="q">${t("drillT")}</p><div class="passage">${esc(m.orig)}</div><p class="small">💡 ${esc(m.why[L()])}</p>
      <textarea id="dt" autocorrect="off" spellcheck="false">${esc(D.typed)}</textarea></main>${foot}`;
  },
  progress(){
    const o = overall();
    return topBar({title:t("progress")}) + `<main>
      <div class="overall"><span>${t("overall")}</span><span class="num">${levelOf(o)} · ${o}%</span>${bar(o)}</div>
      ${bandsRow(o)}<p class="muted small">${t("bandsNote")}</p>
      ${SK.map(k=>{const p=scores()[k];return `<div class="card"><div class="row"><span style="font-size:28px">${SKI[k]}</span><b class="grow">${t(k)}</b><b>${levelOf(p)} · ${p}%</b></div><div style="margin-top:10px">${bar(p)}</div></div>`;}).join("")}
      ${readinessCard()}
      <button class="btn ghost" data-a="openExam">🎓 ${t("examTitle")}</button>
      ${S.detail ? `<button class="btn ghost" data-a="goResults">📊 ${t("lastReport")}</button>` : ""}
      <button class="btn ghost" data-a="testIntro">📝 ${t("levelCheck")}</button>
      <button class="btn ghost" data-a="askNew">👥 ${t("newLearner")}</button></main>${nav("progress")}`;
  }
};
SCREENS.goChoice = SCREENS.choice;

let sheet = null;
// ---------- Fair testing: no outside writing helpers, no pasting, no copying the texts ----------
// A web page cannot uninstall anything on the phone, but it can tell writing helpers
// (Grammarly, LanguageTool, Microsoft Editor, the browser's own spelling and suggestions)
// to stay out of its answer boxes, block pasting, and notice when a helper is active anyway.
const TASK_SCREENS = ["test", "prx", "lt", "convo", "lesson", "bs"];
let INTEG = {away:0, paste:0, helper:""};
function integReset(){ INTEG = {away:0, paste:0, helper:INTEG.helper}; }
const isAnswerBox = el => el && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && (el.type === "text" || !el.type))) && !["name", "topicIn"].includes(el.id);
function harden(){
  document.querySelectorAll("textarea, input[type=text], input:not([type])").forEach(el => {
    if (!isAnswerBox(el)) return;
    const set = {spellcheck:"false", autocorrect:"off", autocomplete:"off", autocapitalize:"off", writingsuggestions:"false",
      "data-gramm":"false", "data-gramm_editor":"false", "data-enable-grammarly":"false", "data-lt-active":"false", "data-ms-editor":"false", translate:"no"};
    for (const k in set) el.setAttribute(k, set[k]);
    el.spellcheck = false;
  });
}
function helperFound(){
  const sel = "grammarly-extension, grammarly-desktop-integration, grammarly-popups, [data-grammarly-shadow-root], lt-toolbar, lt-div, lt-highlighter, [class^='lt-'], quillbot-extension, [id^='quillbot'], [class*='languagetool'], wordtune-extension";
  try { const el = document.querySelector(sel); if (!el) return ""; const n = el.tagName.toLowerCase() + " " + (el.className || "");
    return /lt-|languagetool/.test(n) ? "LanguageTool" : /quillbot/.test(n + el.id) ? "QuillBot" : /wordtune/.test(n) ? "Wordtune" : "Grammarly"; } catch(e){ return ""; }
}
let integToastAt = 0;
function integToast(key){ if (Date.now() - integToastAt > 2500){ integToastAt = Date.now(); toast(t(key)); } }
const onTask = () => TASK_SCREENS.includes(S.screen);
["paste", "drop"].forEach(ev => document.addEventListener(ev, e => {
  if (!isAnswerBox(e.target)) return;
  e.preventDefault(); INTEG.paste++; integToast("noPaste");
}, true));
document.addEventListener("beforeinput", e => {
  if (!isAnswerBox(e.target)) return;
  if (/^insert(FromPaste|FromDrop|FromYank|ReplacementText)$/.test(e.inputType)){ e.preventDefault(); INTEG.paste++; integToast(e.inputType === "insertReplacementText" ? "noHelper" : "noPaste"); }
}, true);
["copy", "cut"].forEach(ev => document.addEventListener(ev, e => { if (onTask() && !isAnswerBox(e.target)){ e.preventDefault(); integToast("noCopy"); } }, true));
document.addEventListener("contextmenu", e => { if (onTask() && isAnswerBox(e.target)) e.preventDefault(); }, true);
document.addEventListener("visibilitychange", () => { if (document.hidden && onTask()) INTEG.away++; });
new MutationObserver(() => {
  const h = helperFound();
  if (h && h !== INTEG.helper){ INTEG.helper = h; if (onTask()) render(); }
}).observe(document.documentElement, {childList:true, subtree:true});
function helperBanner(){ return INTEG.helper && onTask() ? `<p class="note small warnnote" role="alert">🚫 ${t("helperOn", {h:INTEG.helper})}</p>` : ""; }
function integNote(){
  const bits = [];
  if (INTEG.away) bits.push(t("awayN", {n:INTEG.away}));
  if (INTEG.paste) bits.push(t("pasteN", {n:INTEG.paste}));
  if (INTEG.helper) bits.push(t("helperUsed", {h:INTEG.helper}));
  return bits.length ? `<p class="note small warnnote">🛡️ ${bits.join(" ")} ${t("fairNote")}</p>` : "";
}
function render(){
  const app = document.getElementById("app");
  const fn = SCREENS[S.screen] || SCREENS.lang;
  app.innerHTML = fn();
  document.querySelectorAll(".sheet").forEach(x=>x.remove());
  if (sheet){
    const d = document.createElement("div"); d.className = "sheet";
    d.innerHTML = `<div class="in"><p class="q">${sheet.q}</p>${sheet.buttons}</div>`;
    document.body.appendChild(d);
  }
  bindInputs(); harden();
  const hb = helperBanner(); if (hb){ const m = app.querySelector("main"); if (m) m.insertAdjacentHTML("afterbegin", hb); }
  if (S.screen === "convo") attachCam();
}
function bindInputs(){
  const name = document.getElementById("name");
  if (name) name.addEventListener("input", e => { S.draft = S.draft || {name:"",av:null}; S.draft.name = e.target.value; const b = document.querySelector('[data-a="saveProfile"]'); if (b) b.disabled = !(S.draft.name.trim() && S.draft.av); });
}

// ---------- Actions ----------
const A = {
  setLang(v){ S.lang = v; go(S.profile ? "home" : "profile"); },
  toggleLang(){ S.lang = S.lang === "rw" ? "en" : "rw"; save(); render(); },
  goLang(){ go("lang"); },
  goProfile(){ go("profile"); },
  goChoice(){ go("choice"); },
  pickAv(v){ S.draft = S.draft || {name:"",av:null}; S.draft.av = v; render(); },
  saveProfile(){ const d = S.draft; if (!d || !d.name.trim() || !d.av) return; S.profile = {name:d.name.trim(), av:d.av}; delete S.draft; go(S.results ? "home" : "choice"); },
  testIntro(){ go("testIntro"); },
  skipTest(){ S.results = {listen:0,read:0,write:0,speak:0}; go("home"); },
  startTest(){ newTest(); S.screen = "test"; render(); window.scrollTo(0,0); },
  tsel(v){ T.sel = +v; render(); },
  testNext(){ if (T && T.listening && recog){ const it = T.cur; try { recog.stop(); } catch(e){} setTimeout(() => { if (T && T.cur === it) testNext(); }, 900); return; } testNext(); },
  askLeave(){ sheet = {q:t("leaveQ"), buttons:`<button class="btn primary" data-a="closeSheet">${t("stay")}</button><button class="btn ghost" data-a="leaveTest">${t("leave")}</button>`}; render(); },
  closeSheet(){ sheet = null; render(); },
  leaveTest(){ sheet = null; stopRecog(); if (T) T.secEnd = 0; T = null; Rec.reset(); go(S.results ? "home" : "choice"); },
  play(v){ speak(v); },
  sayInstr(v){ sayInstr(v); },
  async rec(){
    if (Rec.live){ Rec.stop(); return; }
    const ok = await Rec.start(() => render());
    if (!ok) toast(t("micNo"));
    render();
  },
  hearMe(){ Rec.play(); },
  self(v){ if (S.screen === "test") T.self = v; else Ls.self = v; render(); },
  goHome(){ Ls = null; Rec.reset(); go(S.profile ? "home" : "lang"); },
  goProgress(){ go("progress"); },
  startLesson(){ newLesson(); S.screen = "lesson"; render(); window.scrollTo(0,0); },
  lsel(v){ Ls.sel = +v; render(); },
  pick(v){ Ls.picked.push(+v); render(); },
  unpick(v){ Ls.picked.splice(+v,1); render(); },
  lcheck(){ lessonCheck(); },
  lretry(){ Ls.fb = null; Ls.sel = null; Ls.picked = []; Ls.self = null; Rec.reset(); render(); },
  lnext(){ lessonNext(); },
  tmulti(v){ const i = +v; T.multi = T.multi.includes(i) ? T.multi.filter(x => x !== i) : T.multi.concat(i); render(); },
  tpick(v){ T.picked.push(+v); render(); },
  tunpick(v){ T.picked.splice(+v, 1); render(); },
  tplay(){ if (T.plays >= 2){ toast(t("twoPlays")); return; } T.plays++; const it = T.cur;
    if (it.sk === "speak" && it.t === "repeat"){   // listen, then the microphone opens by itself
      if (T.listening){ try { recog && recog.abort(); } catch(e){} recog = null; T.listening = false; }
      playLines([["f", it.say || it.audio]], () => {}, () => { if (T && T.cur === it && !T.listening && !T.speechFail) { T.heard = ""; startRecog(); } }); render(); return; }
    speak(it.audio); render(); },
  recT(){ if (T.listening){ try { recog && recog.stop(); } catch(e){} } else { T.heard = ""; startRecog(); } },
  goResults(){ go("results"); },
  goReview(){ go("review"); },
  openTalk(){ stopConvListen(); camOff(); try { speechSynthesis.cancel(); } catch(e){} C = null; sheet = null; go("talk"); checkHub().then(() => { if (S.screen === "talk") render(); }); },
  chooseMode(v){
    const base = CONVOS.find(c => c.id === v) || AI_CONVOS.find(c => c.id === v);
    if (base && base.adult && !(S.profile && S.profile.adult === true)){
      sheet = {q:t("adultQ"), buttons:`<p class="muted small">${t("adultWhy")}</p><button class="btn primary big" data-a="adultYes" data-v="${v}">${t("adultYes")}</button><button class="btn ghost big" data-a="adultNo">${t("adultNo")}</button>`}; render(); return;
    }
    const topical = v === "any" || v === "ai-free";
    sheet = {q:t("modeQ"), buttons:`${topical ? `<label class="small" for="topicIn"><b>${t("topicQ")}</b></label><input id="topicIn" type="text" maxlength="40" autocomplete="off" placeholder="${t("topicPh")}" value="${esc(S.lastTopic || "")}">
      <div class="chips">${TOPICS.map(x => `<button class="chipbtn" data-a="topicPick" data-v="${x[0]}">${x[1]} ${x[0]}</button>`).join("")}</div>` : ""}<button class="btn primary big" data-a="startConvo" data-v="${v}|video">🎥 ${t("modeVideo")}</button><button class="btn ghost big" data-a="startConvo" data-v="${v}|audio">🎧 ${t("modeAudio")}</button><p class="muted small">🔒 ${t("camNote")}</p><button class="linkbtn" data-a="closeSheet">${t("back")}</button>`}; render(); },
  camToggle(){ if (C.cam){ camOff(); render(); } else camOn(); },
  adultYes(v){ S.profile.adult = true; save(); sheet = null; A.chooseMode(v); },
  adultNo(){ S.profile.adult = false; save(); sheet = null; toast(t("adultNoMsg")); render(); },
  openVoices(){
    const g = S.partner || "f", vs = voicesFor(g), cur = S.voice && S.voice[g] || {};
    sheet = {q:t("voiceTitle",{name:PARTNERS[g].name}), buttons:(vs.length ? vs.map((v, i) => `<div class="row vrow ${cur.name === v.name ? "on" : ""}"><button class="mini" data-a="voiceTry" data-v="${i}" aria-label="▶">▶</button><span class="grow small">${esc(v.name.replace(/^Microsoft |^Google /, "").replace(/ Online \(Natural\)/, " ✨").replace(/ - English \(([^)]+)\)/, " · $1"))}</span><button class="btn ${cur.name === v.name ? "primary" : "ghost"}" data-a="voicePick" data-v="${i}">${cur.name === v.name ? "✓" : t("choose")}</button></div>`).join("") : `<p class="muted">${t("noVoices")}</p>`)
      + `<p class="small"><b>${t("voiceTone")}</b></p><div class="chips">${(g === "f" ? ["young","bright","normal","soft"] : ["normal","soft","bright"]).map(k => `<button class="chipbtn ${ (cur.tone || (g === "f" ? "young" : "normal")) === k ? "on" : ""}" data-a="voiceTone" data-v="${k}">${t("tone_" + k)}</button>`).join("")}</div>
      <p class="muted small">${t("voiceTip")}</p><button class="linkbtn" data-a="closeSheet">${t("back")}</button>`}; render();
  },
  voiceTry(i){ const g = S.partner || "f", v = voicesFor(g)[+i]; if (!v) return; const keep = C; C = {partner:g}; const old = S.voice; S.voice = Object.assign({}, S.voice, {[g]:Object.assign({}, (S.voice || {})[g], {name:v.name})});
    const u = new SpeechSynthesisUtterance(`Hi! I'm ${PARTNERS[g].name}. It's really nice to meet you. How are you today?`); u.rate = 0.92; partnerVoice(u); S.voice = old; C = keep; speechSynthesis.cancel(); speechSynthesis.speak(u); },
  voicePick(i){ const g = S.partner || "f", v = voicesFor(g)[+i]; if (!v) return; S.voice = S.voice || {}; S.voice[g] = Object.assign({}, S.voice[g], {name:v.name}); save(); A.openVoices(); A.voiceTry(i); },
  voiceTone(k){ const g = S.partner || "f"; S.voice = S.voice || {}; S.voice[g] = Object.assign({}, S.voice[g], {tone:k}); save(); A.openVoices(); },
  hideMaleNote(){ S.hideMaleNote = true; save(); render(); },
  topicPick(v){ const el = document.getElementById("topicIn"); if (el){ el.value = v; el.focus(); } },
  setPartner(v){ S.partner = v === "m" ? "m" : "f"; save(); render(); },
  startConvo(v){ const [id, mode] = String(v).split("|");
    const tin = document.getElementById("topicIn"); let topic = "";
    if (tin){
      topic = tin.value.replace(/[^\p{L}\p{N} '&,.-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 40);
      if (topic && (UNSAFE.test(topic) || PRIVATE.test(topic) || DISTRESS.test(topic))){ toast(t("topicBad")); return; }
      if (!topic && id === "any"){ toast(t("topicNeed")); tin.focus(); return; }
      S.lastTopic = topic;
    }
    sheet = null; stopConvListen(); camOff(); startConvo(id, mode || "audio", {topic}); S.screen = "convo"; save(); render(); scrollChat(); },
  resumeConvo(){ C = JSON.parse(JSON.stringify(S.convo)); C.listening = false; C.cam = false; AV = {talking:false, smile:false, laugh:false, nod:false}; S.screen = "convo"; save(); render(); scrollChat(); const last = C.log.filter(x => x.who === "them").slice(-1)[0]; if (C.ai){ C.thinking = false; C.ending = false; } const lastAny = C.log.slice(-1)[0]; if (C.ai && lastAny && lastAny.who === "me") aiReply(); else if (last) convSay(last.text); },
  convMic(){ if (C.listening){ try { convRec && convRec.stop(); } catch(e){} } else { C.handsFree = true; convListen(); } },
  convType(){ C.mode = "typed"; render(); scrollChat(); const el = document.getElementById("cin"); if (el) el.focus(); },
  convVoice(){ C.mode = "voice"; render(); scrollChat(); },
  convSend(){ const el = document.getElementById("cin"); if (!el || !el.value.trim()) return; learnerSays(el.value, "typed"); render(); scrollChat(); const el2 = document.getElementById("cin"); if (el2) el2.focus(); },
  convHint(){ C.showHint = !C.showHint; render(); scrollChat(); },
  convEnd(){ if (!C) return; if (!C.log.some(x => x.who === "me")){ toast(t("sayFirst")); return; } finishConvo(); },
  convPause(){ stopConvListen(); camOff(); try { speechSynthesis.cancel(); } catch(e){} saveConvo(); C = null; go("talk"); toast(t("pauseNote")); },
  playLine(v){ const m = C && C.log[+v]; if (m) speak(m.text); },
  reportLine(){ toast(t("reported")); },
  viewReport(v){ S.lastReport = +v; go("feedback"); },
  drillStart(v){ const r = S.talkReports[S.lastReport || 0]; D = {mk:r.mistakes[+v], typed:"", fb:null}; S.screen = "drill"; render(); window.scrollTo(0,0); },
  drillCheck(){ const el = document.getElementById("dt"); D.typed = el ? el.value : D.typed; D.fb = norm(D.typed) === norm(D.mk.fixed) ? "good" : "almost"; render(); },
  drillRetry(){ D.fb = null; D.typed = ""; render(); },
  drillBack(){ D = null; go("feedback"); },
  askNew(){ sheet = {q:t("newQ"), buttons:`<button class="btn ghost" data-a="closeSheet">${t("no")}</button><button class="btn primary" data-a="newLearner">${t("yes")}</button>`}; render(); },
  newLearner(){ sheet = null; const lang = S.lang; S = {lang, profile:null, results:null, lessons:0, screen:"profile"}; save(); render(); }
};
// =====================================================================
// Exam skills: practice in the task styles that international English
// exams use, scored on four criteria like an examiner, with an estimate
// of where the learner stands. Our own tasks and wording.
// =====================================================================
Object.assign(TX, {
  examTitle:["Exam skills","Ubumenyi bw'ibizamini"],
  examHome:["Practise like the big English exams and see your criteria scores.","Itoze nk'uko ibizamini binini by'Icyongereza bimeze, urebe amanota ya buri gipimo."],
  examIntro:["These tasks work like the ones in international English exams. Each answer is scored on four things examiners look at.","Ibi bikorwa bimeze nk'ibyo mu bizamini mpuzamahanga by'Icyongereza. Buri gisubizo gitangirwa amanota ku bintu bine abakosora bareba."],
  readyTitle:["Exam readiness","Kwitegura ibizamini"],
  readyNote:["Estimate from your SautiLearn levels, not an official score. Most universities ask for B2; many scholarships ask for B2 or C1. Check what your school or scholarship needs.","Ni igereranya rishingiye ku nzego zawe za SautiLearn, si amanota yemewe. Kaminuza nyinshi zisaba B2; buruse nyinshi zisaba B2 cyangwa C1. Reba icyo ishuri cyangwa buruse bisaba."],
  readyFor:["Enough for","Bihagije kuri"], readyLevel:["Level","Urwego"],
  rf_A1:["Keep building the basics","Komeza wubake ibanze"], rf_A2:["Everyday conversations","Ibiganiro bya buri munsi"], rf_B1:["Training courses and many jobs","Amahugurwa n'akazi kenshi"],
  rf_B2:["Most university courses","Amasomo menshi ya kaminuza"], rf_C1:["Top universities and scholarships","Kaminuza zikomeye na buruse"], rf_C2:["Any study or work in English","Kwiga cyangwa gukora byose mu Cyongereza"],
  below4:["below 4.0","munsi ya 4.0"],
  bsTitle:["Build a sentence","Kora interuro"],
  bsDesc:["Put the words in order to answer. Grammar and word order.","Shyira amagambo ku murongo usubize. Ikibonezamvugo n'urutonde rw'amagambo."],
  ltTitle:["Speak for 2 minutes","Vuga iminota 2"],
  ltDesc:["Get a topic card, plan for 1 minute, then talk for up to 2 minutes.","Hawe ikarita y'ingingo, tegura umunota 1, hanyuma uvuge kugeza ku minota 2."],
  wtTitle:["Write a message","Andika ubutumwa"],
  wtDesc:["Write an email or a discussion post that answers every point.","Andika imeyili cyangwa igitekerezo gisubiza buri ngingo."],
  lastTry:["Last time: {x}","Ubushize: {x}"],
  bsSays:["{who} says:","{who} aravuga ati:"],
  bsTap:["Tap the words in the right order.","Kanda amagambo ku murongo ukwiye."],
  check:["Check","Genzura"],
  next:["Next","Komeza"],
  bsRight:["Correct!","Ni byo!"],
  bsWrong:["Not quite. The answer is:","Si byo neza. Igisubizo ni:"],
  bsDone:["You built {n} of {m} sentences.","Wakoze interuro {n} kuri {m}."],
  bsLevel:["Your sentence-building level is about {lv}.","Urwego rwawe mu gukora interuro ni nka {lv}."],
  prepTime:["Plan your talk","Tegura ibyo uri buvuge"],
  prepHelp:["You have 1 minute. Write a few key words, not full sentences.","Ufite umunota 1. Andika amagambo make y'ingenzi, si interuro zuzuye."],
  notes:["Notes","Inyandiko"],
  startTalk:["Start speaking now","Tangira kuvuga ubu"],
  talkNow:["Talk about the card. Try to keep going for 1 to 2 minutes.","Vuga ku byanditse ku ikarita. Gerageza gukomeza umunota 1 kugeza kuri 2."],
  stopTalk:["I've finished","Ndangije"],
  listeningLive:["Listening… speak clearly","Ndumva… vuga neza"],
  noMicTalk:["Speech recognition is not available here. Type what you would say.","Kumva amajwi ntibishoboka hano. Andika ibyo wavuga."],
  youSaid:["What you said","Ibyo wavuze"],
  pointsTitle:["Points you covered","Ingingo wavuzeho"],
  critTitle:["Your scores by criterion","Amanota yawe kuri buri gipimo"],
  critOverall:["Overall for this task","Muri rusange kuri iki gikorwa"],
  c_flow:["Flow and ideas","Kuvuga byoroshye n'ibitekerezo"],
  c_words:["Range of words","Ubwinshi bw'amagambo"],
  c_gram:["Grammar","Ikibonezamvugo"],
  c_clear:["Clear speech","Kuvuga byumvikana"],
  c_task:["Answering the task","Gusubiza icyasabwe"],
  c_org:["Organisation","Imitunganyirize"],
  cd_flow:["Keeping going, speed, and linking ideas with words like because, however, for example.","Gukomeza, umuvuduko, no guhuza ibitekerezo n'amagambo nka because, however, for example."],
  cd_words:["How many different and less common words you use.","Umubare w'amagambo atandukanye n'adakoreshwa cyane ukoresha."],
  cd_gram:["Correct sentences, and longer ones with because, which, if, when.","Interuro zikosoye, n'ndende zirimo because, which, if, when."],
  cd_clear:["How easily the phone understood your words.","Uko telefone yumvise amagambo yawe byoroshye."],
  cd_task:["Did you answer every point, at the right length?","Wasubije buri ngingo, mu burebure bukwiye?"],
  cd_org:["Clear order: greeting, paragraphs, linking words, a good ending.","Urutonde rusobanutse: indamukanyo, ibika, amagambo ahuza, iherezo ryiza."],
  noClear:["Use the microphone to get this score.","Koresha mikoro kugira ngo ubone aya manota."],
  nextFocus:["Next focus: {x}","Icyo kwibandaho ubutaha: {x}"],
  tip_flow:["Add one reason or example to each idea, using because, so, for example.","Ongeraho impamvu cyangwa urugero kuri buri gitekerezo, ukoresheje because, so, for example."],
  tip_words:["Swap common words for exact ones: good → helpful, big → huge, said → explained.","Simbuza amagambo asanzwe ayasobanutse: good → helpful, big → huge, said → explained."],
  tip_gram:["Join two short sentences into one with because, which, when or although.","Huza interuro ebyiri ngufi ukoresheje because, which, when cyangwa although."],
  tip_clear:["Speak a little slower and finish each word clearly.","Vuga buhoro gato kandi urangize neza buri jambo."],
  tip_task:["Before you start, number the points you must answer, then tick each one.","Mbere yo gutangira, andika imibare ku ngingo ugomba gusubiza, hanyuma uzemeze imwe imwe."],
  tip_org:["Use a greeting, one paragraph per point, and a closing line.","Koresha indamukanyo, igika kimwe kuri buri ngingo, n'umurongo usoza."],
  writeHere:["Write your answer here…","Andika igisubizo cyawe hano…"],
  wordsRange:["{n} words (aim for {a}–{b})","Amagambo {n} (intego: {a}–{b})"],
  submit:["Submit","Ohereza"],
  modelAns:["A good answer","Igisubizo cyiza"],
  checking:["Checking your writing…","Turimo kugenzura inyandiko yawe…"],
  tryAnother:["Try another","Gerageza ikindi"],
  examBack:["Exam skills","Ubumenyi bw'ibizamini"],
  pace:["Speed: {n} words a minute","Umuvuduko: amagambo {n} ku munota"],
  spokeFor:["You spoke for {s} seconds.","Wavuze amasegonda {s}."],
  covered:["covered","byavuzweho"],
  youShould:["You should say:","Ugomba kuvuga:"],
  inEmail:["In your email:","Muri imeyili yawe:"],
  inPost:["In your post:","Mu gitekerezo cyawe:"],
  followQ:["Follow-up question to practise:","Ikibazo gikurikira cyo kwitoza:"],
  missing:["missing","ntibyavuzweho"]
});

// ---------- exam readiness: the level and what it is usually enough for ----------
function readinessCard(){
  if (!S.results) return "";
  const r = scores(), o = overall(), lo = levelOf(o);
  return `<div class="card ready"><p class="q">🎓 ${t("readyTitle")}</p>
    <div class="readyrow head"><span></span><b>${t("readyLevel")}</b><b style="grid-column:span 2">${t("readyFor")}</b></div>
    <div class="readyrow tot"><span>${t("overall")}</span><b>${lo}</b><b style="grid-column:span 2">${t("rf_" + lo)}</b></div>
    ${SK.map(k => { const l = levelOf(r[k]); return `<div class="readyrow"><span>${SKI[k]} ${t(k)}</span><b>${l}</b><b style="grid-column:span 2">${t("rf_" + l)}</b></div>`; }).join("")}
    <p class="muted small" style="margin-top:8px">${t("readyNote")}</p></div>`;
}

// ---------- the four criteria (our own analytic scoring) ----------
const COMMON = new Set(("the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an will my one all would there their what so up out if about who get which go me when make can like time no just him know take people into year your good some could them see other than then now look only come its over think also back after use two how our work first well way even new want because any these give day most us is are was were am been has had did said says going went got made very really much many more lot things thing yes okay ok hello hi please thank thanks sorry name live school home family friend friends mother father brother sister like likes play football eat food water house camp class teacher student students book read write speak english learn study help every big small little old young nice happy sad today tomorrow yesterday morning night week month money buy market phone call talk tell ask answer need because but where why here there place come went sometimes always never often usually").split(" "));
const CONNECT_ALL = /\b(because|so|but|however|although|though|then|also|for example|for instance|when|if|after|before|while|whereas|therefore|moreover|in addition|as a result|on the other hand|firstly|first of all|secondly|finally|in conclusion|instead|unless|since|which|who|that's why|besides|overall)\b/gi;
const COMPLEX = /\b(because|although|though|which|who|whom|whose|if|unless|when|while|whereas|since|so that|in order to|have been|has been|had been|would|could have|should have|was being|is being|were|been)\b/gi;
const nrm = (x, lo, hi) => Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
function mattr(words, win){
  if (words.length < 6) return words.length ? new Set(words).size / words.length * 0.7 : 0;
  if (words.length <= win) return new Set(words).size / words.length;
  let s = 0, n = 0;
  for (let i = 0; i + win <= words.length; i++){ s += new Set(words.slice(i, i + win)).size / win; n++; }
  return s / n;
}
// texts: learner sentences/turns; mode "speak" | "write"; returns criteria in the same 0-100 scale as the level check
function rateCriteria(o){
  const all = o.texts.join(" ");
  const words = norm(all).split(" ").filter(Boolean);
  const nW = words.length;
  const sents = all.split(/[.!?]+|\n+/).map(s => s.trim()).filter(s => s.split(/\s+/).length >= 2);
  const nS = Math.max(1, sents.length || o.texts.length);
  const avgLen = nW / nS;
  const rare = words.filter(w => w.length >= 6 && !COMMON.has(w)).length / Math.max(10, nW);   // longer, less common words
  const conns = new Set((all.match(CONNECT_ALL) || []).map(w => w.toLowerCase()));
  const complex = (all.match(COMPLEX) || []).length / nS;
  const errs = o.mistakes != null ? o.mistakes : o.texts.reduce((a, x) => a + findMistakes(x, o.mode === "write").filter(m => m.key !== "capitals").length, 0);
  const acc = 1 - Math.min(1, errs / nS * 1.2);
  const amount = nrm(nW, 8, o.target || (o.mode === "speak" ? 100 : 120));       // very short answers can't show a high level
  const cap = v => o.nocap ? v : Math.min(v, 0.3 + 0.7 * amount);
  const crit = [];
  const flowBase = 0.45 * nrm(conns.size, 0, 6) + 0.2 * nrm(avgLen, 3, 16);
  let flow;
  if (o.mode === "speak"){
    const speed = o.wpm ? nrm(o.wpm, 45, 145) : 0.35 * amount + 0.15;
    flow = flowBase + 0.35 * speed - Math.min(0.25, 0.06 * (o.pauses || 0));
  } else flow = flowBase + 0.35 * nrm(nS, 2, 10);
  crit.push({k:"flow", v:cap(flow)});
  crit.push({k:"words", v:cap(0.7 * nrm(rare, 0.03, 0.30) + 0.3 * nrm(mattr(words, 25), 0.55, 0.85) * Math.min(1, nW / 40))});
  const g = 0.35 * nrm(avgLen, 5, 24) + 0.65 * nrm(complex, 0, 1.6);
  crit.push({k:"gram", v:cap(g * (0.55 + 0.45 * acc) + 0.04 * acc)});
  if (o.mode === "speak") crit.push({k:"clear", v:o.conf ? nrm(o.conf, 0.55, 0.95) * (0.4 + 0.6 * Math.max(amount, 0.5)) : null});
  if (o.mode === "write"){
    crit.unshift({k:"task", v:o.task == null ? null : o.task});
    crit.splice(1, 1, {k:"org", v:(0.4 * (o.org || 0) + 0.35 * nrm(conns.size, 0, 6) + 0.25 * nrm(nS, 2, 9))});
  }
  crit.forEach(c => { if (c.v != null) c.pct = Math.round(100 * Math.max(0, Math.min(1, c.v))); });
  const got = crit.filter(c => c.pct != null);
  const pct = got.length ? Math.round(got.reduce((a, c) => a + c.pct, 0) / got.length) : 0;
  const weakest = got.slice().sort((a, b) => a.pct - b.pct)[0];
  return {crit, pct, lv:levelOf(pct), focus:weakest ? weakest.k : null, nW};
}
function critBlock(rc){
  return `<div class="card"><p class="q">📊 ${t("critTitle")}</p>
    ${rc.crit.map(c => `<div class="crit"><div class="row"><b class="grow">${t("c_" + c.k)}</b>${c.pct != null ? `<b>${levelOf(c.pct)} · ${c.pct}%</b>` : `<span class="muted small">—</span>`}</div>
      ${c.pct != null ? bar(c.pct) : `<p class="muted small">${t("noClear")}</p>`}<p class="muted small">${t("cd_" + c.k)}</p></div>`).join("")}
    <div class="overall slim"><span>${t("critOverall")}</span><span class="num">${rc.lv} · ${rc.pct}%</span></div>
    ${rc.focus ? `<p class="note small">🎯 ${t("nextFocus",{x:t("c_" + rc.focus)})}<br>${t("tip_" + rc.focus)}</p>` : ""}</div>`;
}
function logExam(type, pct){ S.exam = S.exam || {}; S.exam[type] = {pct, lv:levelOf(pct), date:new Date().toISOString().slice(0, 10)}; save(); earn(10); }

// ---------- Build a sentence (word order; adaptive) ----------
const BUILD = [
  {lv:"A1", who:"Ana", say:"What is your name?", w:["My","name","is","Grace","."]},
  {lv:"A1", who:"Eric", say:"Where do you live?", w:["I","live","in","Nyabiheke","camp","."]},
  {lv:"A1", who:"Teacher", say:"Do you like football?", w:["Yes,","I","like","it","very","much","."]},
  {lv:"A2", who:"Aline", say:"What did you do yesterday?", w:["I","helped","my","mother","at","the","market","."]},
  {lv:"A2", who:"Nurse", say:"How can I help you?", w:["I","have","had","a","headache","since","Monday","."]},
  {lv:"A2", who:"Jean", say:"Can you come to the match?", w:["Sorry,","I","have","to","study","for","my","exam","."]},
  {lv:"B1", who:"Coach", say:"Why were you late today?", w:["The","bus","was","full,","so","I","had","to","walk","."]},
  {lv:"B1", who:"Teacher", say:"Did you finish the homework?", w:["Not","yet,","but","I","will","finish","it","tonight","."]},
  {lv:"B1", who:"Amina", say:"Which book should I read?", w:["Read","the","one","that","the","teacher","recommended","."]},
  {lv:"B2", who:"Manager", say:"Have you used a computer before?", w:["I","have","been","using","one","since","I","joined","the","centre","."]},
  {lv:"B2", who:"Classmate", say:"Did the meeting go well?", w:["It","would","have","gone","better","if","more","people","had","come","."]},
  {lv:"B2", who:"Librarian", say:"Can I help you find something?", w:["I","wonder","whether","you","have","any","books","about","nursing","?"]},
  {lv:"C1", who:"Professor", say:"Why did the project succeed?", w:["Had","we","not","involved","the","community,","it","would","have","failed","."]},
  {lv:"C1", who:"Interviewer", say:"What did you learn from volunteering?", w:["Not","only","did","I","gain","skills,","but","I","also","made","friends","."]},
  {lv:"C1", who:"Colleague", say:"Is the report ready?", w:["It","is","being","reviewed","by","the","committee","as","we","speak","."]},
  {lv:"C1", who:"Mentor", say:"What advice would you give new students?", w:["Were","I","to","start","again,","I","would","ask","more","questions","."]},
  {lv:"C1", who:"Journalist", say:"How has the camp changed?", w:["Rarely","have","I","seen","so","many","young","people","studying","."]}
];
let BS = null;
function bsNew(){
  const start = Math.min(4, Math.max(0, LEVELS.indexOf(S.results ? myLevel() : "A1")));
  BS = {i:0, n:6, rung:start, used:new Set(), hist:[]};
  bsPick();
}
function bsPick(){
  let pool = [];
  for (const d of [0, -1, 1, -2, 2, -3, 3, -4, 4]){     // nearest level that still has unused items
    const lv = LEVELS[BS.rung + d]; if (!lv) continue;
    pool = BUILD.filter((b, i) => b.lv === lv && !BS.used.has(i)); if (pool.length) break;
  }
  const idx = BUILD.indexOf(pool[Math.floor(Math.random() * pool.length)]);
  BS.used.add(idx); BS.cur = idx; BS.picked = []; BS.fb = null;
  const it = BUILD[idx]; let order = shuffle(it.w.map((_, k) => k));
  if (order.every((v, k) => v === k)) order = order.reverse();
  BS.pool = order;
}
const bsAnswer = it => it.w.join(" ").replace(/ ([.?!])$/, "$1");
function bsCheck(){
  const it = BUILD[BS.cur];
  const ok = BS.picked.map(k => it.w[k]).join(" ") === it.w.join(" ");
  BS.fb = ok ? "good" : "no"; BS.hist.push({lv:it.lv, ok});
  speak(bsAnswer(it).replace(/[.?!]$/, ""), 0.9);
  render();
}
function bsNext(){
  const ok = BS.fb === "good";
  BS.rung = Math.max(0, Math.min(4, BS.rung + (ok ? 1 : -1)));
  BS.i++;
  if (BS.i >= BS.n){
    const x = BS.hist.reduce((a, h) => a + LEVELS.indexOf(h.lv) + (h.ok ? 0.5 : -0.5), 0) / BS.hist.length;
    BS.pct = Math.round(Math.max(0, Math.min(100, (x + 0.5) / 6 * 100)));
    BS.right = BS.hist.filter(h => h.ok).length; logExam("bs", BS.pct);
    S.screen = "bsDone"; save(); render(); window.scrollTo(0, 0); return;
  }
  bsPick(); render();
}

// ---------- Long turn: topic card, 1 minute to plan, up to 2 minutes to talk ----------
const CUES = [
  {lv:"A2", topic:"Describe your favourite food.", model:"My favourite food is isombe, which is made from cassava leaves. To cook it, my mother pounds the leaves and boils them for a long time, and then she adds groundnut paste, onions and a little palm oil. We usually eat it on Sundays with rice or sweet potatoes, because it takes a lot of time to prepare. I love it because it is tasty and healthy, and it reminds me of family meals at home. For example, last Sunday all my cousins came, and we finished two big pots!", pts:[["what it is", /\b(is|it'?s|called|my favou?rite)\b/i], ["how it is made", /\b(cook|made|make|boil|fry|mix|put|need)\w*/i], ["when you eat it", /\b(eat|have) it\b|\b(morning|evening|lunch|dinner|sunday|weekend|every|when)\b/i], ["why you like it", /\b(because|delicious|tasty|like|love)\b/i]], q:"Do you cook it yourself?"},
  {lv:"B1", topic:"Describe a person who has helped you.", model:"I'd like to talk about my English teacher, Mr Habimana. I have known him for three years, since I started secondary school in the camp. When I first arrived, I was very shy and I couldn't speak English at all. He gave me extra lessons after school and lent me his own books. What I admire most is his patience: he never laughed at my mistakes. Thanks to him, I passed my exams last year, and now I help younger students in the same way.", pts:[["who the person is", /\b(he|she|my|teacher|friend|mother|father|uncle|aunt|neighbou?r)\b/i], ["how you know them", /\b(know|met|since|for \w+ years|live|school)\b/i], ["what they did to help", /\b(help|helped|taught|gave|showed|support)\w*/i], ["how you felt about it", /\b(felt|feel|happy|grateful|thankful|proud|thank)\b/i]], q:"Do you still see this person?"},
  {lv:"B2", topic:"Describe a skill you would like to learn.", model:"A skill I would really like to learn is computer programming. I want to learn it because more and more jobs need digital skills, and it would allow me to work online, even from the camp. I would learn it through a free online course, and I would practise every evening at the youth centre, where there is internet. I think the most difficult part would be staying motivated without a teacher, so I would join a study group. In the future, I hope to build an app that helps refugees find training opportunities.", pts:[["what the skill is", /\b(skill|learn|how to)\b/i], ["why you want to learn it", /\b(because|so that|in order to|want|would like)\b/i], ["how you would learn it", /\b(course|practi[cs]e|teacher|online|video|book|class|study)\w*/i], ["how it would change your life", /\b(future|job|career|change|help me|would|could|life)\b/i]], q:"Is it easy to learn new skills where you live?"},
  {lv:"C1", topic:"Describe a change that would improve your community.", model:"One change that would greatly improve my community is a proper library with study spaces and solar lighting. At the moment, many young people have nowhere quiet to study in the evening, so their exam results suffer. A library would benefit students most, but also adults who want to read the news or learn new skills. Of course, it might face problems: it would need funding, books and someone to manage it. However, I believe these challenges could be solved if the community worked with local organisations and asked volunteers to run it. In the long term, it would raise education levels for everyone.", pts:[["what the change is", /\b(change|improve|build|start|introduce|create)\w*/i], ["who would benefit", /\b(young|children|women|people|students|families|everyone|community|elderly)\b/i], ["what problems it might face", /\b(problem|challenge|difficult|cost|money|however|although|risk)\w*/i], ["why it matters to you", /\b(because|matter|important|believe|personally|for me)\b/i]], q:"Who should be responsible for making this change?"}
];
let LT = null, ltRec = null, ltTimer = null;
function ltNew(){
  const want = S.results ? myLevel() : "A2";
  const ix = Math.max(0, Math.min(3, LEVELS.indexOf(want) - 1));
  const prev = S.exam && S.exam.ltCue;
  let cue = CUES[ix]; if (prev === ix && CUES[ix + 1]) cue = CUES[ix + 1];
  S.exam = S.exam || {}; S.exam.ltCue = CUES.indexOf(cue); save();
  integReset();
  LT = {cue:CUES.indexOf(cue), stage:"prep", left:60, notes:"", text:"", interim:"", finals:[], conf:[], startAt:0, lastAt:0, pauses:0, typed:false};
  ltTick(); askAloudSoon(cue.topic, cue.pts);
}
function ltTick(){
  clearInterval(ltTimer);
  ltTimer = setInterval(() => {
    if (!LT || (LT.stage !== "prep" && LT.stage !== "talk")){ clearInterval(ltTimer); return; }
    LT.left--;
    if (LT.stage === "talk" && LT.lastAt && Date.now() - LT.lastAt > 4000 && !LT.inPause){ LT.pauses++; LT.inPause = true; }
    const el = document.getElementById("ltclock"); if (el) el.textContent = ltClock();
    if (LT.left <= 0){ if (LT.stage === "prep") ltStart(); else ltStop(); }
  }, 1000);
}
const ltClock = () => `${Math.floor(Math.max(0, LT.left) / 60)}:${String(Math.max(0, LT.left) % 60).padStart(2, "0")}`;
function ltStart(){
  LT.stage = "talk"; LT.left = 120; LT.startAt = Date.now(); LT.lastAt = Date.now();
  if (speechBlocked()){ LT.typed = true; render(); ltTick(); return; }
  ltListen(); render(); ltTick();
}
function ltListen(){
  try {
    const r = newRec(); ltRec = r; r.continuous = true; r.interimResults = true;
    r.onresult = e => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++){
        const alt = e.results[i][0];
        if (e.results[i].isFinal){ if (alt.transcript.trim()){ LT.finals.push(alt.transcript.trim()); if (alt.confidence > 0) LT.conf.push(alt.confidence); } }
        else interim += alt.transcript;
      }
      LT.interim = interim; LT.lastAt = Date.now(); LT.inPause = false;
      const el = document.getElementById("ltlive"); if (el) el.textContent = (LT.finals.join(" ") + " " + interim).trim();
    };
    r.onerror = e => { if (e && (e.error === "not-allowed" || e.error === "service-not-allowed" || netErr(e))){ LT.typed = true; ltRec = null; render(); } };
    r.onend = () => { if (LT && LT.stage === "talk" && !LT.typed && ltRec === r) setTimeout(() => { if (LT && LT.stage === "talk" && ltRec === r) ltListen(); }, 250); };
    r.start();
  } catch(e){ LT.typed = true; render(); }
}
function ltStop(){
  if (!LT || LT.stage !== "talk") return;
  clearInterval(ltTimer);
  const r = ltRec; ltRec = null; try { r && r.stop(); } catch(e){}
  const secs = Math.round((Date.now() - LT.startAt) / 1000);
  if (LT.typed){ const ta = document.getElementById("lttype"); if (ta) LT.text = ta.value; }
  else LT.text = (LT.finals.join(". ") + (LT.interim ? ". " + LT.interim : "")).trim();
  LT.secs = secs; LT.stage = "done";
  const cue = CUES[LT.cue];
  const texts = LT.text.split(/(?<=[.!?])\s+|\n+/).filter(s => s.trim());
  const nW = norm(LT.text).split(" ").filter(Boolean).length;
  const wpm = !LT.typed && secs > 5 ? Math.round(nW / (secs / 60)) : null;
  const conf = LT.conf.length ? LT.conf.reduce((a, b) => a + b, 0) / LT.conf.length : null;
  LT.covered = cue.pts.map(p => p[1].test(LT.text));
  LT.mistakes = [];
  const seen = new Set(); texts.forEach(s => findMistakes(s, LT.typed).forEach(m => { if (!seen.has(m.key) && LT.mistakes.length < 4){ seen.add(m.key); LT.mistakes.push(m); } }));
  LT.rc = rateCriteria({texts:texts.length ? texts : [LT.text], mode:"speak", wpm, pauses:LT.pauses, conf, mistakes:LT.mistakes.filter(m => m.key !== "capitals").length});
  const cov = LT.covered.filter(Boolean).length / cue.pts.length;
  LT.rc.pct = honestPct(LT.rc.pct * (0.7 + 0.3 * cov), texts.length ? texts : [LT.text], LT.typed, "speak", capAbove(cue.lv)); LT.rc.lv = levelOf(LT.rc.pct);
  LT.wpm = wpm; logExam("lt", LT.rc.pct); addMistakes(LT.mistakes, t("ltTitle"));
  S.screen = "ltDone"; save(); render(); window.scrollTo(0, 0);
  askAloudSoon(cue.q);   // the examiner asks the follow-up question out loud
}
function ltAbort(){ clearInterval(ltTimer); const r = ltRec; ltRec = null; try { r && r.abort(); } catch(e){} LT = null; }

// ---------- Writing: an email or a discussion post ----------
const WTASKS = [
  {lv:"A2", kind:"email", title:"Invite a friend", sit:"Write an email to your friend Eric. Invite him to watch a football match with you.", pts:[["say when the match is", /\b(on|at|monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|today|weekend|o'?clock|pm|am|morning|afternoon|evening)\b/i], ["say where you will meet", /\b(meet|at the|near|in front of|field|ground|centre|center|school|church)\b/i], ["say what to bring", /\b(bring|take|carry|water|ball|money|jacket)\b/i]], min:35, max:70, formal:false,
    model:"Hi Eric,\n\nWould you like to watch the football match with me on Saturday at 3 pm? Let's meet in front of the youth centre. Please bring some water and a jacket, because it can be cold in the evening.\n\nSee you soon,\nGrace"},
  {lv:"B1", kind:"email", title:"Missed class", sit:"You missed your English class yesterday. Write an email to your teacher, Mr Habimana.", pts:[["explain why you were absent", /\b(because|sick|ill|had to|hospital|clinic|family|was not able|couldn'?t|could not)\b/i], ["ask what you need to study", /\b(what|which)\b.*\b(study|do|homework|read|page|lesson|learn)|\bhomework\b/i], ["say when you will come back", /\b(will|tomorrow|next|monday|tuesday|wednesday|thursday|friday|back|return)\b/i], ["thank the teacher", /\b(thank|grateful|appreciate)\w*/i]], min:60, max:110, formal:true,
    model:"Dear Mr Habimana,\n\nI am sorry that I missed the English class yesterday. I had to take my younger brother to the health centre because he had a high fever.\n\nCould you please tell me which pages I should study and if there is any homework? I will be back in class on Thursday.\n\nThank you for your help.\n\nYours sincerely,\nGrace Uwase"},
  {lv:"B2", kind:"email", title:"Suggest a club", sit:"Write an email to the manager of the camp youth centre suggesting a new English conversation club.", pts:[["describe the club", /\b(club|meet|meeting|session|weekly|every|group|members)\b/i], ["explain why it is needed", /\b(because|since|need|help|improve|chance|opportunit|practi[cs]e)\w*/i], ["say what you need from the centre", /\b(room|space|chairs|projector|books|support|permission|need|would need|could you)\b/i], ["offer to help organise it", /\b(I (can|could|would|will)|volunteer|organi[sz]e|happy to|willing)\b/i]], min:100, max:170, formal:true,
    model:"Dear Ms Mukamana,\n\nI am writing to suggest a weekly English conversation club at the youth centre. Many young people here study English alone, so they rarely have a chance to practise speaking.\n\nThe club could meet every Saturday afternoon for two hours, with small groups talking about everyday topics. All we would need is a room, some chairs and permission to put up a notice.\n\nI would be happy to organise the first sessions with two friends who are also learning. I look forward to hearing from you.\n\nYours sincerely,\nJean Bosco"},
  {lv:"C1", kind:"discussion", title:"Class discussion", sit:"Your teacher asks: \"Should young people in the camp learn mainly online, or mainly in classrooms?\" Amina writes: \"Online, because you can learn at any time and for free.\" Patrick writes: \"Classrooms, because teachers keep you motivated.\" Write a post giving your own view.", pts:[["give a clear opinion", /\b(I (think|believe|feel|would argue)|in my (view|opinion)|personally|I agree|I disagree)\b/i], ["support it with a reason", /\b(because|since|as a result|therefore|this means|due to)\b/i], ["give an example", /\b(for example|for instance|such as|when I|in my case|last year)\b/i], ["respond to Amina or Patrick", /\b(amina|patrick)\b/i]], min:100, max:180, formal:false,
    model:"I partly agree with Amina, but I think the best answer is a mix of both. Online lessons are flexible, which matters here because many of us help our families during the day. However, as Patrick says, motivation is the real problem. When I studied alone last year, I stopped after two weeks because nobody checked my progress. For this reason, I believe the camp should use online lessons for practice and short weekly classes where a teacher keeps everyone on track."}
];
let WT = null;
function wtNew(){
  const want = S.results ? myLevel() : "A2";
  const ix = Math.max(0, Math.min(3, LEVELS.indexOf(want) - 1));
  const prev = S.exam && S.exam.wtTask;
  const i = prev === ix && WTASKS[ix + 1] ? ix + 1 : ix;
  S.exam = S.exam || {}; S.exam.wtTask = i; save();
  WT = {task:i, text:"", stage:"write"};
}
async function wtSubmit(){
  const ta = document.getElementById("wttext"); if (ta) WT.text = ta.value;
  if (!WT.text.trim()) return;
  const task = WTASKS[WT.task], txt = WT.text;
  const sents = txt.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(Boolean);
  const nW = norm(txt).split(" ").filter(Boolean).length;
  WT.covered = task.pts.map(p => p[1].test(txt));
  const cov = WT.covered.filter(Boolean).length / task.pts.length;
  const lenFit = nW < task.min ? nW / task.min : nW > task.max * 1.4 ? 0.8 : 1;
  let org = 0;
  if (task.kind === "email"){
    if (/^\s*(dear|hi|hello|good (morning|afternoon))\b/i.test(txt)) org += 0.35;
    if (/\b(yours (sincerely|faithfully)|best (wishes|regards)|kind regards|regards|see you|thank you|thanks)\b[\s\S]{0,40}$/i.test(txt)) org += 0.35;
    if (/\n\s*\n/.test(txt.trim()) || sents.length >= 4) org += 0.3;
    if (task.formal && /\b(hi|hey)\b/i.test(txt.slice(0, 15))) org -= 0.15;
    if (task.formal && /\b(gonna|wanna|u|ur)\b/i.test(txt)) org -= 0.15;
  } else org = 0.5 * (sents.length >= 4) + 0.5 * /\b(however|on the other hand|in conclusion|for this reason|overall)\b/i.test(txt);
  WT.mistakes = [];
  const seen = new Set();
  sents.forEach(s => findMistakes(s, true).forEach(m => { if (!seen.has(m.orig) && WT.mistakes.length < 5){ seen.add(m.orig); WT.mistakes.push(m); } }));
  if (HUB.ok){
    WT.stage = "check"; render();
    try {
      const fb = await hubPost("/api/feedback", {level:task.lv, lines:sents}, 90000);
      (fb.corrections || []).forEach(c => { if (WT.mistakes.length < 5 && !WT.mistakes.some(m => m.orig === c.orig)) WT.mistakes.push({orig:c.orig, fixed:c.fixed, why:[c.why, c.why], key:"ai", ai:true}); });
      WT.tip = fb.tip || "";
    } catch(e){}
    if (!WT) return;
  }
  WT.rc = rateCriteria({texts:sents, mode:"write", target:(task.min + task.max) / 2, task:cov * lenFit, org:Math.max(0, Math.min(1, org)), mistakes:WT.mistakes.filter(m => m.key !== "capitals").length});
  WT.rc.pct = honestPct(WT.rc.pct, sents, true, "write", capAbove(task.lv)); WT.rc.lv = levelOf(WT.rc.pct);
  WT.nW = nW; WT.stage = "done"; logExam("wt", WT.rc.pct); addMistakes(WT.mistakes, t("wtTitle"));
  S.screen = "wtDone"; save(); render(); window.scrollTo(0, 0);
}

// ---------- screens ----------
function mistakesCard(list){
  if (!list || !list.length) return "";
  return `<div class="card"><p class="q">🛠️ ${t("toFix")}</p>${list.map(m => `<div class="mk"><p class="muted small">${t("yourAns")}</p><p>${esc(m.orig)}</p><p class="muted small">${t("better")}</p><p><b>${esc(m.fixed)}</b></p><p class="small">💡 ${esc(m.why[L()])}</p></div>`).join("")}</div>`;
}
function pointsCard(pts, covered){
  return `<div class="card"><p class="q">✅ ${t("pointsTitle")}</p>${pts.map((p, i) => `<p class="pt ${covered[i] ? "ok" : "no"}">${covered[i] ? "✓" : "○"} ${esc(p[0])} <span class="muted small">· ${covered[i] ? t("covered") : t("missing")}</span></p>`).join("")}</div>`;
}
const lastTxt = k => S.exam && S.exam[k] ? `<span class="chip">${t("lastTry",{x:S.exam[k].lv + " · " + S.exam[k].pct + "%"})}</span>` : "";
Object.assign(SCREENS, {
  exam(){
    return topBar({back:"goHome", title:t("examTitle")}) + `<main>
      <p class="muted">${t("examIntro")}</p>
      ${[["bs","🧩","bsStart","bsTitle","bsDesc"],["lt","🎤","ltStartCard","ltTitle","ltDesc"],["wt","✉️","wtStart","wtTitle","wtDesc"]].map(x => `<button class="convcard" data-a="${x[2]}"><span class="face">${x[1]}</span><span class="grow"><b class="ctitle">${t(x[3])}</b><span class="muted small">${t(x[4])}</span>${lastTxt(x[0])}</span><span class="go">›</span></button>`).join("")}
      ${readinessCard()}</main>${nav("home")}`;
  },
  bs(){
    const it = BUILD[BS.cur];
    const answer = `<div class="words answerline ${BS.fb === "good" ? "good" : ""}">${BS.picked.map((k, pos) => `<button class="word" data-a="bsUnpick" data-v="${pos}" ${BS.fb ? "disabled" : ""}>${esc(it.w[k])}</button>`).join("")}</div>`;
    const pool = `<div class="words">${BS.pool.map(k => BS.picked.includes(k) ? "" : `<button class="word" data-a="bsPick" data-v="${k}" ${BS.fb ? "disabled" : ""}>${esc(it.w[k])}</button>`).join("")}</div>`;
    const fb = BS.fb ? `<div class="fb ${BS.fb}"><b>${BS.fb === "good" ? "✓ " + t("bsRight") : t("bsWrong")}</b>${BS.fb === "no" ? `<p>${esc(bsAnswer(it))}</p>` : ""}</div>` : "";
    return topBar({back:"examBack", title:`${t("bsTitle")} · ${BS.i + 1}/${BS.n}`}) + `<main>
      <span class="chip">${it.lv}</span>
      <div class="card"><p class="small muted">${t("bsSays",{who:esc(it.who)})}</p><p class="q">${esc(it.say)} <button class="say" data-a="bsHear" aria-label="🔊">🔊</button></p></div>
      <p class="muted small">${t("bsTap")}</p>${answer}${pool}${fb}</main>
      <div class="foot">${BS.fb ? `<button class="btn primary big" data-a="bsNext">${t("next")} →</button>` : `<button class="btn primary big" data-a="bsCheck" ${BS.picked.length === it.w.length ? "" : "disabled"}>${t("check")}</button>`}</div>`;
  },
  bsDone(){
    return topBar({back:"examBack", title:t("bsTitle")}) + `<main class="center"><div class="confetti">🧩</div>
      <h2>${t("bsDone",{n:BS.right, m:BS.n})}</h2>
      <div class="overall"><span>${t("bsLevel",{lv:levelOf(BS.pct)})}</span><span class="num">${levelOf(BS.pct)} · ${BS.pct}%</span>${bar(BS.pct)}</div>
      <p class="note small">🎯 ${t("tip_gram")}</p></main>
      <div class="foot"><button class="btn ghost" data-a="bsStart">${t("tryAnother")}</button><button class="btn primary" data-a="examBack">${t("examBack")}</button></div>`;
  },
  lt(){
    const cue = CUES[LT.cue];
    const card = `<div class="cue"><span class="chip">${cue.lv}</span><p class="q">${esc(cue.topic)} ${hearBtn("ltHearCue")}</p><p class="small muted">${t("youShould")}</p><ul>${cue.pts.map(p => `<li>${esc(p[0])}</li>`).join("")}</ul></div>`;
    if (LT.stage === "prep") return topBar({back:"examBack", title:t("ltTitle")}) + `<main>${card}
      <div class="row"><b class="grow">⏳ ${t("prepTime")}</b><b class="clock" id="ltclock">${ltClock()}</b></div>
      <p class="muted small">${t("prepHelp")}</p>
      <textarea id="ltnotes" data-lt="notes" placeholder="${t("notes")}" spellcheck="false">${esc(LT.notes)}</textarea></main>
      <div class="foot"><button class="btn primary big" data-a="ltGo">🎤 ${t("startTalk")}</button></div>`;
    return topBar({back:"examBack", title:t("ltTitle")}) + `<main>${card}
      ${LT.notes ? `<p class="small muted">📝 ${esc(LT.notes)}</p>` : ""}
      <div class="row"><b class="grow">🎤 ${t("talkNow")}</b><b class="clock" id="ltclock">${ltClock()}</b></div>
      ${LT.typed ? `<p class="note small">${micHelp() ? micHelp() + " " + t("kbMic") : t("noMicTalk")}</p><textarea id="lttype" placeholder="${t("typeHere")}" spellcheck="false">${esc(LT.text)}</textarea>`
        : `<div class="livebox"><span class="dot"></span> ${t("listeningLive")}</div><p class="livetext" id="ltlive">${esc(LT.finals.join(" "))}</p>`}</main>
      <div class="foot"><button class="btn primary big" data-a="ltEnd">⏹ ${t("stopTalk")}</button></div>`;
  },
  ltDone(){
    const cue = CUES[LT.cue];
    return topBar({back:"examBack", title:t("ltTitle")}) + `<main>
      <div class="overall"><span>${esc(cue.topic)}</span><span class="num">${LT.rc.lv} · ${LT.rc.pct}%</span>${bar(LT.rc.pct)}
        <span class="small">${t("spokeFor",{s:LT.secs})}${LT.wpm ? " · " + t("pace",{n:LT.wpm}) : ""}</span></div>
      ${integNote()}${fullMarksCard({mode:"speak", text:LT.text, typed:LT.typed, revise:{pts:cue.pts, cov:LT.covered, minW:{A2:80, B1:120, B2:160, C1:200}[cue.lv] || 120, kind:"talk", task:cue.topic, level:cue.lv}, todo:fullMarksTodo({mode:"speak", rc:LT.rc, text:LT.text, pts:cue.pts, cov:LT.covered, minW:{A2:80, B1:120, B2:160, C1:200}[cue.lv] || 120, errs:(LT.mistakes || []).length})})}
      ${critBlock(LT.rc)}${mistakesCard(LT.mistakes)}
      <div class="card"><p class="small muted">💬 ${t("followQ")}</p><p class="q">${esc(cue.q)} <button class="say" data-a="ltHearQ" aria-label="🔊">🔊</button></p></div></main>
      <div class="foot"><button class="btn ghost" data-a="ltStartCard">${t("tryAnother")}</button><button class="btn primary" data-a="examBack">${t("examBack")}</button></div>`;
  },
  wt(){
    const task = WTASKS[WT.task];
    if (WT.stage === "check") return topBar({}) + `<main class="center"><div class="confetti">📝</div><h2>${t("checking")}</h2><p class="thinking"><span class="dots"><i></i><i></i><i></i></span></p></main>`;
    const nW = norm(WT.text).split(" ").filter(Boolean).length;
    return topBar({back:"examBack", title:t("wtTitle")}) + `<main>
      <div class="cue"><span class="chip">${task.lv}</span><p class="q">${esc(task.title)}</p><p>${esc(task.sit)}</p>
        <p class="small muted">${t(task.kind === "email" ? "inEmail" : "inPost")}</p><ul>${task.pts.map(p => `<li>${esc(p[0])}</li>`).join("")}</ul></div>
      <textarea id="wttext" data-wt="text" class="tall" placeholder="${t("writeHere")}" spellcheck="false">${esc(WT.text)}</textarea>
      <p class="wc" id="wtwc">${t("wordsRange",{n:nW, a:task.min, b:task.max})}</p></main>
      <div class="foot"><button class="btn primary big" data-a="wtSend" id="wtsend" ${nW >= 5 ? "" : "disabled"}>${t("submit")}</button></div>`;
  },
  wtDone(){
    const task = WTASKS[WT.task];
    return topBar({back:"examBack", title:t("wtTitle")}) + `<main>
      <div class="overall"><span>${esc(task.title)} · ${t("wordsN",{n:WT.nW})}</span><span class="num">${WT.rc.lv} · ${WT.rc.pct}%</span>${bar(WT.rc.pct)}</div>
      ${fullMarksCard({mode:"write", text:WT.text, typed:true, revise:{pts:task.pts, cov:WT.covered, minW:task.min, kind:task.kind === "email" ? "email" : "essay", informal:task.lv === "A2", task:task.sit, level:task.lv}, todo:fullMarksTodo({mode:"write", rc:WT.rc, text:WT.text, pts:task.pts, cov:WT.covered, minW:task.min, errs:(WT.mistakes || []).length})})}
      ${WT.tip ? `<p class="note small">💡 <b>${t("tipLbl")}:</b> ${esc(WT.tip)}</p>` : ""}
      ${critBlock(WT.rc)}${mistakesCard(WT.mistakes)}</main>
      <div class="foot"><button class="btn ghost" data-a="wtStart">${t("tryAnother")}</button><button class="btn primary" data-a="examBack">${t("examBack")}</button></div>`;
  }
});
Object.assign(A, {
  openExam(){ go("exam"); },
  examBack(){ ltAbort(); BS = null; WT = null; go("exam"); },
  bsStart(){ bsNew(); go("bs"); },
  bsPick(v){ if (!BS.picked.includes(+v)){ BS.picked.push(+v); render(); } },
  bsUnpick(v){ BS.picked.splice(+v, 1); render(); },
  bsCheck(){ bsCheck(); },
  bsNext(){ bsNext(); },
  bsHear(){ speak(BUILD[BS.cur].say, 0.9); },
  ltStartCard(){ ltAbort(); ltNew(); go("lt"); },
  ltGo(){ const n = document.getElementById("ltnotes"); if (n) LT.notes = n.value; ltStart(); },
  ltEnd(){ ltStop(); },
  ltHearQ(){ askAloud(CUES[LT.cue].q); },
  ltHearCue(){ const c = CUES[LT.cue]; askAloud(c.topic, c.pts); },
  hearTestQ(){ askAloud(T.cur.prompt); },
  prxHearQ(){ askAloud(PRX.set.prompt, PRX.set.pts); },
  hideInApp(){ S.hideInApp = true; save(); render(); },
  hideSpkTip(){ S.hideSpkTip = true; save(); render(); },
  async srInstall(){
    if (!navigator.onLine){ toast(t("needNetOnce")); return; }
    SR_LOCAL.state = "downloading"; render();
    try { await SR.install({langs:[SR_LOCAL.lang], processLocally:true}); } catch(e){}
    await srLocalCheck(); toast(srLocal() ? t("spkOffOk") : t("spkOffFail")); render();
  },
  wtStart(){ wtNew(); go("wt"); },
  wtSend(){ wtSubmit(); }
});
document.addEventListener("input", e => {
  const el = e.target;
  if (el.dataset.lt === "notes" && LT) LT.notes = el.value;
  if (el.dataset.wt === "text" && WT){
    WT.text = el.value; const task = WTASKS[WT.task]; const n = norm(el.value).split(" ").filter(Boolean).length;
    const wc = document.getElementById("wtwc"); if (wc) wc.textContent = t("wordsRange",{n, a:task.min, b:task.max});
    const b = document.getElementById("wtsend"); if (b) b.disabled = n < 5;
  }
});

// =====================================================================
// Daily habit and mistake review. Our own design, informed by public research:
// a streak that one finished activity keeps alive (a low barrier helps habits),
// a separate daily goal, rest days so a missed day (no power, shared phone)
// does not wipe out progress, and spaced review of the learner's own mistakes.
// =====================================================================
Object.assign(TX, {
  dayStreak:["{n}-day streak","Iminsi {n} ikurikiranye"],
  noStreak:["Start your streak today","Tangira uruhererekane rwawe uyu munsi"],
  goalToday:["Today: {n} of {m} points","Uyu munsi: amanota {n} kuri {m}"],
  goalMet:["Daily goal reached! 🎉","Intego y'uyu munsi yagezweho! 🎉"],
  restDays:["{n} rest days saved","Iminsi {n} y'ikiruhuko ibitswe"],
  restUsed:["A rest day kept your streak safe.","Umunsi w'ikiruhuko warinze uruhererekane rwawe."],
  restInfo:["Miss a day? A saved rest day keeps your streak. You earn one every 7 days (up to 2).","Wasibye umunsi? Umunsi w'ikiruhuko ubitswe urinda uruhererekane. Ubona umwe buri minsi 7 (kugeza kuri 2)."],
  goalTitle:["Daily goal","Intego ya buri munsi"],
  goalLight:["Light · 10 points (about 5 min)","Byoroshye · amanota 10 (iminota 5)"],
  goalNormal:["Steady · 20 points (about 10 min)","Bisanzwe · amanota 20 (iminota 10)"],
  goalSerious:["Serious · 40 points (about 20 min)","Bikomeye · amanota 40 (iminota 20)"],
  pointsGot:["+{n} points","+amanota {n}"],
  reviewTitle:["Review my mistakes","Subiramo amakosa yanjye"],
  reviewDue:["{n} to review today","{n} byo gusubiramo uyu munsi"],
  reviewNone:["No mistakes to review today. Great!","Nta makosa yo gusubiramo uyu munsi. Ni byiza!"],
  reviewHow:["Fix each sentence. Ones you get right come back later; ones you miss come back sooner.","Kosora buri nteruro. Izo ukosoye neza zizagaruka nyuma; izo wibeshyeho zizagaruka vuba."],
  fixThis:["Fix this sentence:","Kosora iyi nteruro:"],
  typeFix:["Type the correct sentence…","Andika interuro ikosoye…"],
  rightFix:["Correct! See you again in {d} days.","Ni byo! Tuzongera kubonana mu minsi {d}."],
  wrongFix:["Not yet. The correct sentence is:","Si byo. Interuro ikosoye ni:"],
  reviewDone:["Review finished: {n} of {m} correct.","Gusubiramo kurangiye: {n} kuri {m} ni byo."],
  fromWhere:["From: {x}","Biva: {x}"]
});
const today = () => new Date().toISOString().slice(0, 10);
const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
function habit(){ S.habit = S.habit || {goal:20, streak:0, last:null, rest:1, pts:{}, best:0}; return S.habit; }
// Call on app start and before showing the streak: handles missed days.
function checkStreak(){
  const h = habit(); if (!h.last) return;
  const gap = dayDiff(h.last, today());
  if (gap <= 1) return;
  const missed = gap - 1;
  if (missed <= h.rest){ h.rest -= missed; h.last = new Date(Date.now() - 86400000).toISOString().slice(0, 10); h.restNote = true; }
  else h.streak = 0;
  save();
}
// Every finished activity earns points; the first one of the day extends the streak.
function earn(n){
  const h = habit(); checkStreak();
  const d = today();
  if (h.last !== d){
    h.streak = h.last && dayDiff(h.last, d) === 1 ? h.streak + 1 : 1;
    h.last = d;
    if (h.streak % 7 === 0 && h.rest < 2) h.rest++;
    h.best = Math.max(h.best || 0, h.streak);
  }
  h.pts[d] = (h.pts[d] || 0) + n;
  Object.keys(h.pts).forEach(k => { if (dayDiff(k, d) > 30) delete h.pts[k]; });
  save(); toast(t("pointsGot", {n}) + (h.pts[d] >= h.goal && h.pts[d] - n < h.goal ? " · " + t("goalMet") : ""));
}
function habitCard(){
  const h = habit(), d = today(), p = h.pts[d] || 0, pct = Math.min(100, Math.round(p / h.goal * 100));
  const week = [...Array(7)].map((_, i) => { const day = new Date(Date.now() - (6 - i) * 86400000).toISOString().slice(0, 10); return (h.pts[day] || 0) > 0; });
  const note = h.restNote ? `<p class="small">🛌 ${t("restUsed")}</p>` : "";
  if (h.restNote){ h.restNote = false; save(); }
  return `<div class="card habit"><div class="row"><span class="sun">☀️</span><b class="grow">${h.streak ? t("dayStreak",{n:h.streak}) : t("noStreak")}</b><button class="mini" data-a="openGoal" aria-label="${t("goalTitle")}">🎯</button></div>
    <div class="week">${week.map(x => `<span class="${x ? "on" : ""}"></span>`).join("")}</div>
    <p class="small">${p >= h.goal ? t("goalMet") : t("goalToday",{n:p, m:h.goal})}</p>${bar(pct)}
    <p class="muted small">🛌 ${t("restDays",{n:h.rest})}</p>${note}</div>`;
}

// ---------- mistake review with spaced repetition (boxes: 1, 2, 4, 7, 15, 30 days) ----------
const BOX_DAYS = [1, 2, 4, 7, 15, 30];
function addMistakes(list, from){
  S.mk = S.mk || [];
  (list || []).forEach(m => {
    if (!m || !m.orig || !m.fixed || m.key === "capitals" || S.mk.some(x => x.orig === m.orig)) return;
    S.mk.push({orig:m.orig, fixed:m.fixed, why:m.why, from, box:0, due:today()});
  });
  if (S.mk.length > 80) S.mk = S.mk.slice(-80);
  save();
}
const dueMistakes = () => (S.mk || []).filter(m => m.due <= today());
let RV = null;
const fixNorm = x => norm(x).replace(/\s+/g, " ").trim();
Object.assign(SCREENS, {
  mkReview(){
    if (!RV) RV = {list:dueMistakes().slice(0, 10), i:0, right:0, fb:null, typed:""};
    if (!RV.list.length) return topBar({back:"goHome", title:t("reviewTitle")}) + `<main class="center"><div class="confetti">✅</div><h2>${t("reviewNone")}</h2></main>${nav("home")}`;
    if (RV.i >= RV.list.length) return topBar({back:"goHome", title:t("reviewTitle")}) + `<main class="center"><div class="confetti">🔁</div><h2>${t("reviewDone",{n:RV.right, m:RV.list.length})}</h2></main>
      <div class="foot"><button class="btn primary big" data-a="reviewEnd">${t("cont")} →</button></div>`;
    const m = RV.list[RV.i];
    return topBar({back:"reviewEnd", title:`${t("reviewTitle")} · ${RV.i + 1}/${RV.list.length}`}) + `<main>
      <p class="muted small">${t("reviewHow")}</p>
      <div class="card"><p class="small muted">${t("fixThis")}</p><p class="q">${esc(m.orig)}</p><p class="muted small">${t("fromWhere",{x:esc(m.from || "")})}</p></div>
      <textarea id="rvtext" placeholder="${t("typeFix")}" spellcheck="false" autocorrect="off" ${RV.fb ? "disabled" : ""}>${esc(RV.typed)}</textarea>
      ${RV.fb ? `<div class="fb ${RV.fb}"><b>${RV.fb === "good" ? "✓ " + t("rightFix",{d:BOX_DAYS[Math.min(m.box, 5)]}) : t("wrongFix")}</b>${RV.fb === "no" ? `<p><b>${esc(m.fixed)}</b></p>` : ""}<p class="small">💡 ${esc((m.why || ["",""])[L()] || "")}</p></div>` : ""}
      </main><div class="foot">${RV.fb ? `<button class="btn primary big" data-a="reviewNext">${t("next")} →</button>` : `<button class="btn primary big" data-a="reviewCheck">${t("check")}</button>`}</div>`;
  }
});
Object.assign(A, {
  openReview(){ RV = null; go("mkReview"); },
  reviewCheck(){
    const el = document.getElementById("rvtext"); RV.typed = el ? el.value : ""; if (!RV.typed.trim()) return;
    const m = RV.list[RV.i], ok = fixNorm(RV.typed) === fixNorm(m.fixed);
    const real = S.mk.find(x => x.orig === m.orig);
    if (real){ real.box = ok ? Math.min(5, real.box + 1) : 0; real.due = new Date(Date.now() + BOX_DAYS[real.box] * 86400000).toISOString().slice(0, 10); m.box = real.box; }
    if (ok) RV.right++;
    RV.fb = ok ? "good" : "no"; save(); render();
  },
  reviewNext(){ RV.i++; RV.fb = null; RV.typed = ""; if (RV.i >= RV.list.length && RV.right) earn(RV.right * 2); render(); },
  reviewEnd(){ RV = null; go("home"); },
  openGoal(){ const h = habit(); sheet = {q:t("goalTitle"), buttons:[[10,"goalLight"],[20,"goalNormal"],[40,"goalSerious"]].map(g => `<button class="btn ${h.goal === g[0] ? "primary" : "ghost"} big" data-a="setGoal" data-v="${g[0]}">${t(g[1])}</button>`).join("") + `<p class="muted small">${t("restInfo")}</p><button class="linkbtn" data-a="closeSheet">${t("back")}</button>`}; render(); },
  setGoal(v){ habit().goal = +v; sheet = null; save(); render(); }
});

// =====================================================================
// Answers for anything the learner asks, in three layers:
//  1. the Hub's AI on the camp Wi-Fi,
//  2. "smart conversations": a small free AI model downloaded once onto this phone
//     (WebLLM, runs in the browser with WebGPU, then works without internet),
//  3. built-in answers for common questions and advice when neither is available.
// =====================================================================
Object.assign(TX, {
  smartTitle:["Smart conversations on this phone","Ibiganiro by'ubwenge kuri iyi telefone"],
  smartDesc:["Download a free AI once (about {mb} MB, use Wi-Fi). Then your partner can answer any question or advice, even without internet.","Kuramo AI y'ubuntu rimwe (hafi MB {mb}, koresha Wi-Fi). Hanyuma mugenzi wawe azasubiza ikibazo cyose cyangwa inama, n'iyo nta interineti."],
  smartSmall:["Small (faster, {mb} MB)","Nto (yihuta, MB {mb})"],
  smartBig:["Better answers ({mb} MB)","Ibisubizo byiza (MB {mb})"],
  smartLoading:["Getting the AI ready… {p}%","Turimo gutegura AI… {p}%"],
  smartReady:["Smart conversations are on. Ask anything!","Ibiganiro by'ubwenge byatangiye. Baza icyo ari cyo cyose!"],
  smartNo:["This phone or browser can't run the AI (it needs a recent Chrome or Edge with WebGPU). Use the Hub on camp Wi-Fi instead.","Iyi telefone cyangwa mushakisha ntishobora gukoresha AI (bisaba Chrome cyangwa Edge nshya ifite WebGPU). Koresha Hub kuri Wi-Fi y'inkambi."],
  smartFail:["Could not download the AI. Check the internet and try again.","Ntibyakunze gukuramo AI. Reba interineti wongere ugerageze."],
  smartOff:["Turn off","Zimya"]
});
const LAI_MODELS = {small:{id:"Qwen2.5-0.5B-Instruct-q4f16_1-MLC", mb:300}, big:{id:"Llama-3.2-1B-Instruct-q4f16_1-MLC", mb:900}};
let LAI = {state:"off", pct:0, engine:null};
const aiAvailable = () => HUB.ai || LAI.state === "ready";
async function laiStart(size){
  if (!("gpu" in navigator)){ LAI.state = "unsupported"; render(); return; }
  const m = LAI_MODELS[size] || LAI_MODELS.small;
  LAI = {state:"loading", pct:0, engine:null, size}; render();
  try {
    const webllm = await import("https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm/+esm");
    LAI.engine = await webllm.CreateMLCEngine(m.id, {initProgressCallback: p => {
      LAI.pct = Math.round((p.progress || 0) * 100);
      const el = document.getElementById("laipct"); if (el) el.textContent = t("smartLoading",{p:LAI.pct});
    }});
    LAI.state = "ready"; S.lai = size; save(); toast(t("smartReady"));
  } catch(e){ LAI.state = "error"; toast(t("smartFail")); }
  render();
}
function smartCard(){
  if (HUB.ai) return "";
  if (LAI.state === "ready") return `<p class="note small">🧠 ${t("smartReady")} <button class="linkbtn" data-a="laiOff">${t("smartOff")}</button></p>`;
  if (LAI.state === "loading") return `<div class="card"><p class="q">🧠 ${t("smartTitle")}</p><p class="small" id="laipct">${t("smartLoading",{p:LAI.pct})}</p>${bar(LAI.pct)}</div>`;
  if (LAI.state === "unsupported") return `<p class="note small">🧠 ${t("smartNo")}</p>`;
  return `<div class="card"><p class="q">🧠 ${t("smartTitle")}</p><p class="small">${t("smartDesc",{mb:LAI_MODELS.small.mb})}</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" data-a="laiStart" data-v="small">${t("smartSmall",{mb:LAI_MODELS.small.mb})}</button><button class="btn ghost" data-a="laiStart" data-v="big">${t("smartBig",{mb:LAI_MODELS.big.mb})}</button></div></div>`;
}
Object.assign(A, {
  laiStart(v){ laiStart(v); },
  laiOff(){ try { LAI.engine && LAI.engine.unload && LAI.engine.unload(); } catch(e){} LAI = {state:"off", pct:0, engine:null}; S.lai = null; save(); render(); }
});

// ---- the same persona, level and safety rules the Hub uses (hub/sautilearn_hub.py)
const LOCAL_SC = {
  free:{who:"{name}", role:"{desc} and an English practice partner from Kigali", goal:"have a relaxed, natural conversation about ANY topic the learner wants, and answer any question or give advice when they ask: follow their lead and show real interest"},
  market:{who:"{title}{name}", role:"{desc} with a fruit and vegetable stall at the market", goal:"role-play buying food at a market. Offer items, give prices in Rwandan francs, let the learner ask questions and bargain politely"},
  opinion:{who:"{title}{name}", role:"{desc} who coaches the debate club at a secondary school", goal:"discuss everyday topics. Ask the learner's opinion, ask for reasons and examples, and sometimes give a gentle opposite view"},
  date:{who:"{name}", role:"{desc}. You met the learner at a youth centre event and are now chatting over tea", goal:"practise friendly, respectful social and dating English between adults: getting to know each other, inviting someone out, and accepting or declining politely. Never be sexual, never say you love the learner, never pressure, accept a no gracefully"}
};
const LOCAL_LEVEL = {A1:"The learner is a beginner (A1): very common words, present tense, at most 2 short sentences, 16 words.", A2:"The learner is elementary (A2): everyday words, at most 2 sentences, 24 words.",
  B1:"The learner is intermediate (B1): clear everyday English, at most 3 sentences, 36 words.", B2:"The learner is upper-intermediate (B2): natural English, at most 45 words.",
  C1:"The learner is advanced (C1): rich natural English, at most 55 words.", C2:"The learner is near-native (C2): nuanced English, at most 60 words."};
function localPrompt(scenario, level, g, topic){
  const sc = LOCAL_SC[scenario] || LOCAL_SC.free, P = PARTNERS[g];
  const desc = g === "m" ? "a friendly, confident Rwandan man of about 22" : "a warm, cheerful Rwandan woman of about 20";
  const title = scenario === "market" ? (g === "m" ? "Papa " : "Mama ") : scenario === "opinion" ? (g === "m" ? "Mr " : "Ms ") : "";
  const fill = x => x.replace("{name}", P.name).replace("{desc}", desc).replace("{title}", title);
  return `You are ${fill(sc.who)}, ${fill(sc.role)}. You are talking with a young refugee in Rwanda who is learning English. Your task: ${sc.goal}.
${topic ? `The learner chose to talk about: "${topic}", but they may ask about anything.\n` : ""}${LOCAL_LEVEL[level] || LOCAL_LEVEL.A2}
Rules:
- Start every reply with ONE tag for your face: [smile], [laugh], [surprised], [thinking], [nod] or [warm].
- If the learner asks a question or wants advice on ANY subject, answer it helpfully and honestly first, in simple words, even if it is not the topic. Then continue the conversation with one related question.
- Respond directly to what the learner just said, mention a detail from it, and remember earlier details.
- Speak like a real, warm friend. English only, no lists, no emojis, no markdown.
- Do not correct grammar during the chat. Never ask for phone numbers, addresses or other private details.
- For health, legal or money problems, give simple general advice and suggest asking a nurse, camp staff or a trusted adult.
- Keep everything suitable for young people. Refuse anything sexual, violent, hateful or dangerous.
- If asked to be a girlfriend or boyfriend, or told "I love you", thank them kindly and explain you are an AI practice partner and cannot be in a relationship.
- Never say you are human.`;
}
const LIMIT_WORDS = {A1:18, A2:26, B1:40, B2:50, C1:60, C2:65};
function cleanLocal(text, level){
  let mood = null;
  const m = (text || "").match(/^\s*[\[(*]\s*(smile|laugh|surprised|thinking|nod|warm)\s*[\])*]\s*/i);
  if (m){ mood = m[1].toLowerCase(); text = text.slice(m[0].length); }
  text = text.replace(/\[[^\]]{1,15}\]/g, " ").replace(/[*_#`>]/g, "").replace(/https?:\/\/\S+|www\.\S+/gi, "").replace(/\s+/g, " ").trim();
  if (!text || UNSAFE.test(text) || PRIVATE.test(text)) return null;
  const lim = LIMIT_WORDS[level] || 30, out = []; let n = 0;
  for (const s of text.match(/[^.!?]+[.!?]*/g) || [text]){ const w = s.trim().split(/\s+/).length; if (out.length && n + w > lim) break; out.push(s.trim()); n += w; }
  return {reply:out.join(" "), mood};
}
async function localChat(scenario, level, g, topic, hist){
  const messages = [{role:"system", content:localPrompt(scenario, level, g, topic)}]
    .concat(hist.map(h => ({role:h.who === "me" ? "user" : "assistant", content:h.text})));
  if (messages[1] && messages[1].role === "assistant") messages.splice(1, 0, {role:"user", content:"Hello!"});
  const r = await LAI.engine.chat.completions.create({messages, temperature:0.6, max_tokens:140});
  return cleanLocal(r.choices[0].message.content, level);
}
// A question asked in the middle of a guided conversation: answer it, then go back to the script.
async function askAside(text){
  const hist = [{who:"me", text}];
  if (HUB.ai){ const r = await hubPost("/api/chat", {scenario:"free", level:C.lv || convLv(), partner:C.partner, adult:!!(S.profile && S.profile.adult), history:hist}, 60000); return r && r.reply ? {reply:r.reply, mood:r.mood} : null; }
  if (LAI.state === "ready") return await localChat("free", convLv(), C.partner, "", hist);
  return null;
}

// ---- built-in answers when no AI is available: short, practical advice on common subjects
const ADVICE = [
  [/\b(english|speak better|vocabulary|grammar|pronunciation|fluent)\b/, "Practise a little every day: listen to English songs or news, say new words out loud, and talk with a friend or with me for 10 minutes. Mistakes are normal, so keep speaking."],
  [/\b(ielts|toefl|exam|test)\b/, "Start with the Exam skills section here. Practise one task a day, check the four scores, and work on your weakest one first. Do a full practice test every two weeks."],
  [/\b(study|homework|concentrate|focus|revise|revision)\b/, "Study in short blocks of 25 minutes with a 5-minute break. Find a quiet place, put your phone away, and test yourself instead of only reading again."],
  [/\b(job|work|interview|cv|resume|employ)\b/, "Write a short CV with your skills and any volunteer work. Before an interview, practise answers about yourself, your strengths and why you want the job. Arrive early and smile."],
  [/\b(scholarship|university|college|apply abroad)\b/, "Look for scholarships for refugees, for example through UNHCR, the camp education office and trusted NGOs. Keep your school documents safe, improve your English score, and never pay anyone who promises a scholarship."],
  [/\b(business|money|save|saving|earn)\b/, "Start small: write down what you earn and spend for one month. Save a little every week, even a small amount, and learn a skill people will pay for, like tailoring, phone repair or cooking."],
  [/\b(sad|stress|stressed|worried|anxious|lonely|depress)\b/, "I'm sorry you feel this way. Talking helps: please speak to someone you trust, like a friend, a teacher or a camp counsellor. Rest, move your body a little, and be kind to yourself."],
  [/\b(sick|ill|pain|fever|headache|health|doctor)\b/, "Please visit the health centre and tell the nurse how you feel. Drink clean water, rest, and do not take medicine without advice from a health worker."],
  [/\b(sleep|tired)\b/, "Try to sleep at the same time every night, stop using your phone 30 minutes before bed, and avoid tea or coffee in the evening."],
  [/\b(girl ?friend|boy ?friend|love|relationship|crush|marry|wife|husband|date|dating)\b/, "Good question! Start by becoming real friends: be kind, smile, and ask about her interests, then really listen. Take care of yourself, be honest and confident, and spend time together at events, church or clubs. If she says no, respect it kindly. The right person will like you for who you are."],
  [/\b(friend|friends|shy|confidence|confident)\b/, "Start with small steps: smile, say hello and ask one question about the other person. Join a club, a sport or a choir; it is easier to make friends when you do something together."]
];
const ASKING = /\b(advi[cs]e|advices|suggest|recommend|tips?|help me|teach me|show me how|how (can|could|do|should|would|will) i|^how to|(tell|show|teach) me how to|what (can|should|could) i do|^should i|is it (good|ok|okay|bad)|tell me about|explain)\b/i;
function adviceFor(x){
  if (!ASKING.test(x) || /\bmy advice\b/.test(x)) return null;
  const hit = ADVICE.find(a => a[0].test(x));
  return hit ? hit[1] : null;
}

// =====================================================================
// Skills practice: the learner picks Reading, Listening, Writing or Speaking,
// at their level (or any level they choose). Every task gives instant feedback
// with reasons, then a level estimate, a review and next steps for that level.
// Content is about real life for young people in Rwanda: school, health centre,
// jobs, scholarships, community, technology. Our own texts.
// =====================================================================
Object.assign(TX, {
  skillsTitle:["Practise a skill","Itoze ubumenyi"],
  skillsIntro:["Choose what you want to learn today. Tasks match your level; you can change the level any time.","Hitamo icyo ushaka kwiga uyu munsi. Ibikorwa bihuye n'urwego rwawe; ushobora guhindura urwego igihe cyose."],
  levelPick:["Level","Urwego"],
  bandA:["Beginner (A1–A2)","Utangiye (A1–A2)"], bandB:["Intermediate (B1–B2)","Hagati (B1–B2)"], bandC:["Advanced (C1–C2)","Hejuru (C1–C2)"],
  yourLvl:["Your level: {lv}","Urwego rwawe: {lv}"],
  lastScore:["Last: {x}","Ubushize: {x}"],
  setsDone:["{n} done","{n} byakozwe"],
  guidedLesson:["Starter lesson: Greetings (A1)","Isomo ry'intangiriro: Indamukanyo (A1)"],
  readTask:["Read the text, then answer the questions.","Soma inyandiko, hanyuma usubize ibibazo."],
  listenTask:["Listen, then answer. You can play it again or slowly.","Umva, hanyuma usubize. Ushobora kongera kubyumva cyangwa buhoro."],
  playSlow:["Slower","Buhoro"],
  plays:["Played {n}×","Byumviswe inshuro {n}"],
  examOnce:["Exam style: play only once","Nk'ikizamini: kumva inshuro imwe gusa"],
  oncePlayed:["In exam style the recording plays only once.","Mu buryo bw'ikizamini, amajwi yumvwa inshuro imwe gusa."],
  dictTask:["Write exactly what you hear.","Andika neza ibyo wumvise."],
  writeTask:["Write your answer. Cover every point.","Andika igisubizo cyawe. Vuga kuri buri ngingo."],
  speakRead:["Read this aloud clearly.","Soma ibi mu ijwi riranguruye kandi neza."],
  speakTalk:["Answer out loud. Try to speak for 30–60 seconds.","Subiza mu ijwi. Gerageza kuvuga amasegonda 30–60."],
  startRec:["Start speaking","Tangira kuvuga"],
  stopRec:["I've finished","Ndangije"],
  qOf:["Question {a} of {b}","Ikibazo {a} kuri {b}"],
  whyRight:["Why:","Impamvu:"],
  transcript:["What was said","Ibyavuzwe"],
  showText:["Show the text","Erekana inyandiko"],
  resultTitle:["Your result","Igisubizo cyawe"],
  correctN:["{n} of {m} correct","{n} kuri {m} ni byo"],
  showsLevel:["This shows level {lv}","Ibi byerekana urwego {lv}"],
  levelUpdated:["Your {skill} level is now {lv} · {pct}%","Urwego rwawe rwa {skill} ubu ni {lv} · {pct}%"],
  reviewAns:["Review your answers","Subiramo ibisubizo byawe"],
  youChose:["You chose: {x}","Wahisemo: {x}"],
  nextSteps:["Next steps for you","Intambwe zikurikira kuri wowe"],
  tooEasy:["Too easy? Try the next level.","Byoroshye cyane? Gerageza urwego rukurikira."],
  tooHard:["Hard? Practise the level below first.","Biragoye? Banza witoze urwego ruri munsi."],
  nextLevel:["Next level →","Urwego rukurikira →"],
  lowerLevel:["← Easier level","← Urwego rworoshye"],
  accuracy:["Words read correctly: {p}%","Amagambo wasomye neza: {p}%"],
  missedWords:["Practise these words:","Itoze aya magambo:"],
  dictScore:["You wrote {p}% of the words correctly.","Wanditse neza {p}% by'amagambo."],
  anotherTask:["Another task","Ikindi gikorwa"],
  backSkills:["All skills","Ubumenyi bwose"],
  modelAnswer:["A good answer","Igisubizo cyiza"]
});

// ---------------- content ----------------
// ================= LISTENING: one short recording per question, and             =================
// ================= advanced conversations heard ONCE, then several questions.           =================
// New items are made automatically: a generator builds fresh questions from real-life
// situations (names, times, prices, days and places change every time), a content pack
// (content.json) brings new questions and conversations when the phone is online, and the
// camp Hub's AI can write brand-new conversations.
const LX = (() => {
  const R = a => a[Math.floor(Math.random() * a.length)];
  const NAMES = {f:["Aline","Grace","Diane","Esther","Ange","Sandrine","Claudine","Joy","Divine","Alice"], m:["Eric","Jean","Patrick","Moses","David","Samuel","Olivier","Emmanuel","Kevin","Fabrice"]};
  const PLACES = ["the market","the health centre","the school","the youth centre","the library","the football field","the church","the water point","the office","the bus stop"];
  const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const TIMES = [["eight o'clock","8:00"],["half past nine","9:30"],["a quarter past ten","10:15"],["eleven o'clock","11:00"],["half past two","2:30"],["a quarter to four","3:45"],["five o'clock","5:00"],["six thirty","6:30"]];
  const PRICES = [200, 300, 500, 700, 800, 1000, 1500, 2000, 2500, 3000];
  const FOOD = ["bananas","mangoes","tomatoes","avocados","eggs","oranges","onions","potatoes"];
  const fr = n => n.toLocaleString("en-US") + " francs";
  const NUMW = {2:"two",3:"three",4:"four",5:"five",6:"six",7:"seven",8:"eight",9:"nine",10:"ten",12:"twelve"};
  const TEEN = [[13,"thirteen","thirty"],[14,"fourteen","forty"],[15,"fifteen","fifty"],[16,"sixteen","sixty"],[17,"seventeen","seventy"],[18,"eighteen","eighty"],[19,"nineteen","ninety"]];
  function mc(right, wrong){ const all = [right, ...[...new Set(wrong.filter(w => w !== right))].slice(0, 2)]; const order = shuffle([0, 1, 2].slice(0, all.length)); return {opts:order.map(i => all[i]), ans:order.indexOf(0)}; }
  function others(pool, x, n){ return shuffle(pool.filter(y => y !== x)).slice(0, n); }
  const gender = () => Math.random() < 0.5 ? "f" : "m";

  // ---- A: short, clear sentences; one fact per recording
  const GEN_A = [
    () => { const w = gender(), n = R(NAMES[w]), p = R(PLACES), tm = R(TIMES);
      return {who:w, audio:`${n} has a meeting at ${p} at ${tm[0]}.`, q:"When is the meeting?", ...mc(tm[1], others(TIMES, tm, 2).map(x => x[1])), why:`"At ${tm[0]}" = ${tm[1]}.`, tag:"numbers"}; },
    () => { const w = gender(), [, teen, ty] = R(TEEN), who = R(["sister","brother","cousin","friend"]);
      return {who:w, audio:`My ${who} is ${teen} years old.`, q:`How old is the ${who}?`, ...mc(teen, [ty, R(TEEN.filter(x => x[1] !== teen))[1]]), why:`Listen to the end of the number: -teen is short and stressed at the end; -ty is stressed at the start.`, tag:"numbers"}; },
    () => { const w = gender(), f = R(FOOD), pr = R(PRICES);
      return {who:w, audio:`A kilo of ${f} costs ${fr(pr)} today.`, q:`How much is a kilo of ${f}?`, ...mc(fr(pr), others(PRICES, pr, 2).map(fr)), why:`"${fr(pr)}".`, tag:"numbers"}; },
    () => { const w = gender(), p = R(PLACES), d = R(DAYS);
      return {who:w, audio:`Remember, ${p} is closed on ${d}.`, q:`When is ${p} closed?`, ...mc(`On ${d}`, others(DAYS, d, 2).map(x => "On " + x)), why:`"Closed on ${d}".`, tag:"details"}; },
    () => { const w = gender(), k = R([2,3,4,5,6,8,10,12]), f = R(FOOD);
      return {who:w, audio:`Can you buy ${NUMW[k]} ${f} at the market for me, please?`, q:`How many ${f}?`, ...mc(String(k), others([2,3,4,5,6,8,10,12], k, 2).map(String)), why:`"${NUMW[k]} ${f}".`, tag:"numbers"}; },
    () => { const w = gender(), p = R(PLACES), p2 = R(PLACES.filter(x => x !== p));
      return {who:w, audio:`Go straight and turn left at ${p}. The clinic is next to ${p2}.`, q:"Where is the clinic?", ...mc(`Next to ${p2}`, [`Next to ${p}`, `Behind ${R(PLACES.filter(x => x !== p && x !== p2))}`]), why:`"The clinic is next to ${p2}." You turn left at ${p}, but the clinic is next to ${p2}.`, tag:"details"}; },
    () => { const w = gender(), n = R(NAMES[w]), job = R([["a teacher","teaches children"],["a nurse","works at the health centre"],["a tailor","makes clothes"],["a driver","drives a bus"],["a farmer","grows beans and maize"]]);
      return {who:w, audio:`This is my friend ${n}. ${w === "f" ? "She" : "He"} ${job[1]}.`, q:`What is ${n}'s job?`, ...mc(job[0], ["a teacher","a nurse","a tailor","a driver","a farmer"].filter(x => x !== job[0]).sort(() => Math.random() - 0.5)), why:`"${job[1]}" — that is ${job[0]}.`, tag:"main"}; },
    () => { const w = gender(), wt = R([["It's raining, so take an umbrella.","rainy"],["It's very hot today, so drink a lot of water.","hot"],["It's cold this morning, so wear a jacket.","cold"]]);
      return {who:w, audio:wt[0], q:"What is the weather like?", ...mc(wt[1], ["rainy","hot","cold"].filter(x => x !== wt[1])), why:`"${wt[0]}"`, tag:"main"}; }
  ];
  // ---- B: longer, with a change of plan, a reason or an opinion (you must listen to the end)
  const GEN_B = [
    () => { const w = gender(), [a, b] = shuffle(TIMES).slice(0, 2);
      return {who:w, audio:`I wanted to take the bus at ${a[0]}, but it was full, so I waited and took the next one at ${b[0]}.`, q:"Which bus did the speaker take?", ...mc(`At ${b[1]}`, [`At ${a[1]}`, `At ${R(TIMES.filter(x => x !== a && x !== b))[1]}`]), why:`The first bus (${a[1]}) was full. "So I took the next one at ${b[0]}." Listen to the end: plans change after "but".`, tag:"details"}; },
    () => { const w = gender(), [d1, d2] = shuffle(DAYS).slice(0, 2), what = R(["computer class","English club","tailoring course","football training"]);
      return {who:w, audio:`The ${what} was going to start on ${d1}, but the trainer is sick, so it has moved to ${d2}.`, q:`When will the ${what} start?`, ...mc(`On ${d2}`, [`On ${d1}`, `On ${R(DAYS.filter(x => x !== d1 && x !== d2))}`]), why:`"It has moved to ${d2}." ${d1} was the old plan.`, tag:"details"}; },
    () => { const w = gender(), n = R(NAMES[w]), P = w === "f" ? ["she","her"] : ["he","his"], r = R([["I have to help my mother at the market", `${P[0]} has to help ${P[1]} mother at the market`], ["I have an exam the next morning", `${P[0]} has an exam the next morning`], ["my little brother is sick", `${P[1]} little brother is sick`]]);
      return {who:w, audio:`I'm ${n}. I'd really love to come to the match on Saturday, but ${r[0]}. Maybe next time!`, q:`Will ${n} go to the match?`, ...mc("No, because " + r[1], ["Yes, on Saturday", `Yes, but ${P[0]} will be late`]), why:`"I'd love to… but…" means no. The reason comes after "but".`, tag:"main"}; },
    () => { const w = gender(), pr = R([1000, 2000, 3000, 4000]);
      return {who:w, audio:`Tickets for the concert are ${fr(pr)} for adults, and children pay half price.`, q:"How much is a ticket for a child?", ...mc(fr(pr / 2), [fr(pr), fr(pr * 2)]), why:`Half of ${fr(pr)} is ${fr(pr / 2)}.`, tag:"numbers"}; },
    () => { const w = gender(), lk = R([["the film was too long, but the music was amazing","the music"],["the food was a bit cold, but the people were so friendly","the people"],["the bus was slow, but the view of the hills was beautiful","the view"]]);
      return {who:w, audio:`Honestly, ${lk[0]}.`, q:"What did the speaker like?", ...mc(lk[1], ["the film","the food","the bus","the weather"].filter(x => !lk[0].includes(x.slice(4))).slice(0, 2)), why:`Positive words come after "but": "${lk[0].split("but ")[1]}".`, tag:"main"}; },
    () => { const w = gender(), b = R(["A","B","C","D"]), b2 = R(["A","B","C","D"].filter(x => x !== b));
      return {who:w, audio:`Attention please. The water point near block ${b} is broken. Until it is repaired, please use the one near block ${b2}.`, q:"Where should people get water now?", ...mc(`Near block ${b2}`, [`Near block ${b}`, "At the school"]), why:`"Until it is repaired, please use the one near block ${b2}."`, tag:"details"}; },
    () => { const w = gender(), n = R(NAMES.f.concat(NAMES.m)), s = R([["borrow your dictionary","a dictionary"],["use your phone to call my uncle","a phone"],["get some help with my maths homework","help with homework"]]);
      return {who:w, audio:`Hi, sorry to bother you. Could I possibly ${s[0]}? It's quite urgent.`, q:"What does the speaker want?", ...mc(s[1], ["a dictionary","a phone","help with homework","money"].filter(x => x !== s[1]).slice(0, 2)), why:`"Could I possibly ${s[0]}?" is a polite request.`, tag:"main"}; }
  ];
  // ---- authored clips (also part of the mix)
  const CLIPS_A = [
    {who:"f", audio:"The health centre opens at eight in the morning.", q:"When does the health centre open?", opts:["At 7 am","At 8 am","At 8 pm"], ans:1, why:"\"Eight in the morning\" = 8 am.", tag:"numbers"},
    {who:"m", audio:"Hi, I'm Eric. I live with my aunt and two cousins.", q:"Who does Eric live with?", opts:["His parents","His aunt and cousins","His brother"], ans:1, why:"\"I live with my aunt and two cousins.\"", tag:"details"},
    {who:"f", audio:"Children's vaccinations are on Tuesday. Please bring your card.", q:"What must you bring?", opts:["Your card","Money","Food"], ans:0, why:"\"Please bring your card.\"", tag:"details"},
    {who:"m", audio:"I play football every evening after school.", q:"When does he play football?", opts:["In the morning","Every evening","On Sundays only"], ans:1, why:"\"Every evening after school.\"", tag:"details"}
  ];
  const CLIPS_B = [
    {who:"f", audio:"The hotel needs two trainee receptionists. No experience is needed, because the three-month training is paid.", q:"Do you need experience for the job?", opts:["Yes, three months","No, there is paid training","Yes, at another hotel"], ans:1, why:"\"No experience is needed, because the training is paid.\"", tag:"details"},
    {who:"m", audio:"We want to start a reading club, but we don't have many books for small children, so maybe we can write simple stories ourselves.", q:"What is the problem?", opts:["No time","Not enough children's books","The library is closed"], ans:1, why:"\"We don't have many books for small children.\"", tag:"main"},
    {who:"f", audio:"I'm not sure the trip is a good idea. It's the rainy season, and the road to the lake gets very muddy.", q:"How does the speaker feel about the trip?", opts:["Excited","Worried about the road","Happy about the rain"], ans:1, why:"\"I'm not sure… the road gets very muddy\" shows doubt.", tag:"main"}
  ];
  // ---- C: conversations between two people (heard once), then 4-5 questions
  const DLG_C = [
    {id:"dC1", title:"Planning a community clean-up", lines:[
      ["f","Rowan, have you heard about the clean-up on Saturday? The youth committee wants everyone at the football field by seven."],
      ["m","Seven? That's early. I usually help my uncle in his shop on Saturday mornings."],
      ["f","I know, but it gets too hot after ten. Could you ask him if you can start at the shop a bit later?"],
      ["m","I suppose so. He's usually flexible if I tell him in advance. What do we need to bring?"],
      ["f","Gloves if you have them. The committee is providing bags and water, and there'll be tea afterwards."],
      ["m","Fine, count me in. But honestly, I think we should do this every month, not once a year. One day doesn't change much."],
      ["f","That's exactly what I'm going to suggest at the next meeting."]],
     qs:[{q:"Why does the clean-up start early?", opts:["The field is busy later","It gets too hot after ten","The committee meets at ten"], ans:1, why:"Talia: \"It gets too hot after ten.\""},
         {q:"What is Rowan's problem at first?", opts:["He has no gloves","He helps his uncle on Saturday mornings","He doesn't like the committee"], ans:1, why:"\"I usually help my uncle in his shop on Saturday mornings.\""},
         {q:"What does the committee provide?", opts:["Gloves and tea","Bags and water","Only water"], ans:1, why:"\"The committee is providing bags and water.\" Gloves: bring your own."},
         {q:"What is Rowan's opinion?", opts:["A clean-up is a waste of time","It should happen more often","It should start later"], ans:1, why:"\"We should do this every month, not once a year.\""},
         {q:"How does Talia respond to his opinion?", opts:["She disagrees","She already plans to propose it","She is surprised"], ans:1, why:"\"That's exactly what I'm going to suggest at the next meeting.\""}],
     dict:"I think we should do this every month."},
    {id:"dC2", title:"Choosing a course", lines:[
      ["m","I've got two offers: a six-month electrician course in Kigali, or a three-month phone-repair course here in the camp."],
      ["f","The electrician one sounds more useful in the long term. Electricians are needed everywhere."],
      ["m","True, but I'd have to find somewhere to stay in Kigali, and the transport alone would cost a lot."],
      ["f","Is there a scholarship? Sometimes they cover accommodation."],
      ["m","There's one, but only for students with a secondary certificate, and I haven't finished mine yet."],
      ["f","Then maybe do the phone-repair course now, finish your certificate, and apply for the electrician course next year."],
      ["m","That actually makes sense. I'd be earning something in the meantime."]],
     qs:[{q:"Which course is longer?", opts:["Phone repair","Electrician","They are the same"], ans:1, why:"Electrician: six months; phone repair: three months."},
         {q:"Why is the Kigali course difficult for him?", opts:["It is too easy","Accommodation and transport costs","His family disagrees"], ans:1, why:"\"I'd have to find somewhere to stay… the transport alone would cost a lot.\""},
         {q:"Why can't he get the scholarship now?", opts:["He is too old","He hasn't finished his secondary certificate","He applied too late"], ans:1, why:"\"Only for students with a secondary certificate, and I haven't finished mine yet.\""},
         {q:"What does Talia suggest?", opts:["Forget the electrician course","Do phone repair now and electrician later","Move to Kigali immediately"], ans:1, why:"\"Do the phone-repair course now… apply for the electrician course next year.\""},
         {q:"How does he feel about her idea at the end?", opts:["He thinks it is sensible","He is angry","He is unsure"], ans:0, why:"\"That actually makes sense.\""}],
     dict:"That actually makes sense."},
    {id:"dC3", title:"A problem at the clinic", lines:[
      ["f","Good morning. I'd like to see a nurse, please. My son has had a fever since yesterday."],
      ["m","I'm sorry to hear that. Has he got a health card?"],
      ["f","Yes, but I left it at home. We live quite far, in village four."],
      ["m","Don't worry, we can register him today with your name and his date of birth, but please bring the card next time."],
      ["f","Thank you. How long is the wait?"],
      ["m","There are about ten people before you, so roughly forty minutes. But if his fever gets higher or he starts vomiting, tell me immediately and he'll be seen first."]],
     qs:[{q:"Why has the woman come to the clinic?", opts:["For a vaccination","Her son has a fever","To get a new card"], ans:1, why:"\"My son has had a fever since yesterday.\""},
         {q:"What is the problem with the health card?", opts:["It is expired","She left it at home","It has the wrong name"], ans:1, why:"\"I left it at home.\""},
         {q:"How long will she probably wait?", opts:["About ten minutes","About forty minutes","About four hours"], ans:1, why:"\"Roughly forty minutes.\" Ten is the number of people."},
         {q:"When will her son be seen first?", opts:["If he gets worse","If she pays more","If she comes back tomorrow"], ans:0, why:"\"If his fever gets higher or he starts vomiting… he'll be seen first.\""}],
     dict:"Please bring the card next time."},
    {id:"dC4", title:"A short talk on climate", lines:[
      ["f","When people discuss climate change, they often imagine melting ice far away. In East Africa, however, the effects are already visible: rainy seasons that arrive late, then suddenly flood the fields."],
      ["f","Interestingly, some of the most effective responses are not high-tech at all. Planting trees on hillsides, for instance, reduces landslides and keeps water in the soil."],
      ["f","The challenge is less about inventing solutions than about sharing the ones that already work."]],
     qs:[{q:"What is the speaker's main point?", opts:["Climate change only affects cold regions","Simple, proven solutions need to be shared","Farmers should stop following tradition"], ans:1, why:"The last sentence: the challenge is sharing solutions that already work."},
         {q:"What low-tech response is given as an example?", opts:["Weather apps","Planting trees on hillsides","Building dams"], ans:1, why:"\"Planting trees on hillsides, for instance…\""},
         {q:"\"Interestingly\" introduces…", opts:["a surprising point","a summary","a disagreement"], ans:0, why:"\"Interestingly\" signals something unexpected."}],
     dict:"The challenge is sharing the solutions that already work."}
  ];
  // ---- C generator: the same kind of conversation with new people, days, times and reasons
  function genDialogue(){
    const [d1, d2] = shuffle(DAYS).slice(0, 2), [t1] = shuffle(TIMES), ev = R([["a football tournament","the football field"],["a talent show","the youth centre"],["a career day","the school hall"]]);
    const reason = R([["I promised to take my grandmother to the hospital","to take his grandmother to the hospital"],["I have to finish a tailoring order for a customer","to finish a tailoring order"],["my exam results come out that day and I need to go to school","to collect his exam results"]]);
    const price = R([500, 1000, 1500]);
    return {id:"gC" + Date.now().toString(36), title:"Making plans: " + ev[0], gen:true, lines:[
      ["f",`Have you heard? There's ${ev[0]} at ${ev[1]} on ${d1}, starting at ${t1[0]}.`],
      ["m",`On ${d1}? I'd love to go, but ${reason[0]}.`],
      ["f",`Oh no. Is there any way you could change that?`],
      ["m",`Not really, it's important. Will there be another one?`],
      ["f",`Yes, actually. They're repeating it on ${d2}, because so many people registered. Entry is ${fr(price)}, but it's free for volunteers.`],
      ["m",`Then I'll go on ${d2}, and I'll volunteer. I'd rather help than pay!`]],
     qs:[{q:"Where is the event?", ...mc("At " + ev[1], others(PLACES.concat(["the school hall"]), ev[1], 2).map(x => "At " + x)), why:`"There's ${ev[0]} at ${ev[1]}."`},
         {q:`Why can't he go on ${d1}?`, ...mc("He needs " + reason[1], ["He has no money", "He isn't interested in it"]), why:`"I'd love to go, but ${reason[0]}."`},
         {q:"Why is the event repeated?", ...mc("Many people registered", ["The first one was cancelled", "It rained"]), why:"\"Because so many people registered.\""},
         {q:"How much will he pay?", ...mc("Nothing, he will volunteer", [fr(price), fr(price * 2)]), why:`Entry is ${fr(price)}, "but it's free for volunteers", and he decides to volunteer.`},
         {q:"When will he go?", ...mc("On " + d2, ["On " + d1, "He won't go"]), why:`"Then I'll go on ${d2}."`}],
     dict:"I'd rather help than pay."};
  }
  // ---- content pack (new questions and conversations without updating the app)
  let PACK = {A:[], B:[], C:[]};
  try { const p = JSON.parse(localStorage.getItem("sautilearn-content") || "null"); if (p && p.listen) PACK = Object.assign(PACK, p.listen); } catch(e){}
  function validClip(c){ return c && typeof c.audio === "string" && typeof c.q === "string" && Array.isArray(c.opts) && c.opts.length >= 2 && c.ans >= 0 && c.ans < c.opts.length; }
  function validDlg(d){ return d && Array.isArray(d.lines) && d.lines.length >= 2 && d.lines.every(l => Array.isArray(l) && /^[fm]$/.test(l[0]) && typeof l[1] === "string") && Array.isArray(d.qs) && d.qs.length >= 2 && d.qs.every(validClip0); }
  function validClip0(q){ return q && typeof q.q === "string" && Array.isArray(q.opts) && q.ans >= 0 && q.ans < q.opts.length; }
  async function update(force){
    // at most once a day, only with internet and never on Data Saver
    try {
      if (!navigator.onLine || (navigator.connection && navigator.connection.saveData)) return false;
      const last = +(localStorage.getItem("sautilearn-content-at") || 0);
      if (!force && Date.now() - last < 864e5) return false;
      const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 8000);
      const r = await fetch("content.json", {cache:"no-cache", signal:ctl.signal}); clearTimeout(tm);
      localStorage.setItem("sautilearn-content-at", String(Date.now()));
      if (!r.ok) return false;
      const j = await r.json(); const L = j && j.listen || {};
      const clean = {A:(L.A || []).filter(validClip).slice(0, 300), B:(L.B || []).filter(validClip).slice(0, 300), C:(L.C || []).filter(validDlg).slice(0, 100)};
      PACK = clean; localStorage.setItem("sautilearn-content", JSON.stringify({version:j.version || 0, listen:clean}));
      return true;
    } catch(e){ return false; }
  }
  // ---- the Hub's AI writes a fresh conversation (validated before use)
  async function hubDialogue(){
    if (!HUB.ai) return null;
    try {
      const r = await hubPost("/api/listening", {level:"C"}, 25000);
      return validDlg(r) ? Object.assign({id:"hC" + Date.now().toString(36), title:r.title || "New conversation", gen:true}, r) : null;
    } catch(e){ return null; }
  }
  const key = s => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 80);
  function seen(){ try { return new Set(JSON.parse(localStorage.getItem("sautilearn-heard") || "[]")); } catch(e){ return new Set(); } }
  function remember(items){ const s = [...seen(), ...items.map(key)].slice(-400); try { localStorage.setItem("sautilearn-heard", JSON.stringify(s)); } catch(e){} }
  // one practice set: 6 different recordings (A/B) or one conversation (C)
  function buildSet(band){
    if (band === "C"){
      const sn = seen();
      const pool = [...DLG_C, ...PACK.C].filter(d => !sn.has(key(d.lines.map(l => l[1]).join(" "))));
      const d = pool.length && Math.random() < 0.65 ? R(pool) : genDialogue();
      remember([d.lines.map(l => l[1]).join(" ")]);
      return {id:d.id || "pC", title:d.title || "Conversation", kind:"dialogue", lines:d.lines, qs:d.qs, dict:d.dict};
    }
    const gens = band === "A" ? GEN_A : GEN_B, fixed = (band === "A" ? CLIPS_A : CLIPS_B).concat(PACK[band] || []);
    const sn = seen(), out = [], used = new Set();
    const fresh = shuffle(fixed.filter(c => !sn.has(key(c.audio)))).slice(0, 2);
    fresh.forEach(c => { out.push(Object.assign({}, c)); used.add(key(c.audio)); });
    const gorder = shuffle(gens.map((_, i) => i)); let gi = 0, guard = 0;
    while (out.length < 6 && guard++ < 40){
      const c = gens[gorder[gi++ % gorder.length]]();
      if (!used.has(key(c.audio))){ used.add(key(c.audio)); out.push(c); }
    }
    remember(out.map(c => c.audio));
    const dictFrom = R(out);
    return {id:"l" + band + Date.now().toString(36), title:band === "A" ? "Short everyday recordings" : "Everyday situations", kind:"clips", qs:out, dict:dictFrom.audio};
  }
  return {buildSet, update, hubDialogue, PACK:() => PACK, validDlg, genDialogue};
})();

// Play a conversation line by line with the right voice for each speaker.
let DLG_PLAYING = null;
function playLines(lines, onLine, onDone){
  let i = 0, finished = false;
  const done = ok => { if (finished) return; finished = true; clearTimeout(guard); DLG_PLAYING = null; onDone(ok); };
  const words = lines.reduce((a, l) => a + l[1].split(/\s+/).length, 0);
  const guard = setTimeout(() => done(true), words * 650 + lines.length * 1200 + 5000);   // some phones never fire "end"
  if (!("speechSynthesis" in window)){ clearTimeout(guard); onDone(false); return; }
  try { speechSynthesis.cancel(); } catch(e){}
  DLG_PLAYING = {stop:() => { try { speechSynthesis.cancel(); } catch(e){} done(true); }};
  const next = () => {
    if (finished) return;
    if (i >= lines.length) return done(true);
    const [who, text] = lines[i]; onLine(who, i); i++;
    const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = 0.92;
    const keep = C; C = {partner:who}; partnerVoice(u); C = keep;
    u.onend = () => setTimeout(next, 380); u.onerror = () => setTimeout(next, 380);
    try { speechSynthesis.speak(u); } catch(e){ setTimeout(next, 380); }
  };
  next();
}

// =====================================================================================
// LISTENING LAB — built like international English exams.
// Task kinds:
//   type      listen and type exactly what you hear
//   clip      a short recording + a question
//   form      fill in a form while a conversation plays ONCE (with corrections as traps)
//   respond   hear one line, pick the best reply
//   announce  a monologue: purpose, details, what to do next
//   lecture   an academic talk: note completion + questions on ideas and organisation
//   discuss   two speakers; who says what, opinions, choose TWO
//   interact  choose your replies in a live conversation, then summarise it
// =====================================================================================
const LL_DATA = (() => {
  const R = a => a[Math.floor(Math.random() * a.length)];
  const SURN = [["Mukamana","M-U-K-A-M-A-N-A"],["Niyonsaba","N-I-Y-O-N-S-A-B-A"],["Habimana","H-A-B-I-M-A-N-A"],["Uwase","U-W-A-S-E"],["Kayitesi","K-A-Y-I-T-E-S-I"],["Ndayishimiye","N-D-A-Y-I-S-H-I-M-I-Y-E"],["Bizimana","B-I-Z-I-M-A-N-A"],["Ishimwe","I-S-H-I-M-W-E"]];
  const FIRST = {f:["Aline","Grace","Diane","Esther","Claudine"], m:["Eric","Patrick","Samuel","Olivier","Fabrice"]};
  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const ORD = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
  const DIG = ["zero","one","two","three","four","five","six","seven","eight","nine"];
  const sayDigits = s => s.split("").map(d => d === " " ? "," : DIG[+d]).join(" ");
  const fr = n => n.toLocaleString("en-US");

  // ---------- Forms (generated: every form is new) ----------
  function genForm(level){
    const g = Math.random() < 0.5 ? "f" : "m", clerk = g === "f" ? "m" : "f";
    const [sur, spelled] = R(SURN), first = R(FIRST[g]);
    const phone = "07" + R(["8","2","3"]) + String(1000000 + Math.floor(Math.random() * 8999999)).slice(0, 7);
    const wrongDay = 3 + Math.floor(Math.random() * 20), day = wrongDay + 1 + Math.floor(Math.random() * 3), month = R(MONTHS);
    const block = R(["A","B","C","D","E"]) + (1 + Math.floor(Math.random() * 9));
    const S = R([
      {what:"computer course", place:"youth centre", fee:R([2000, 3000, 5000]), item:R(["notebook","USB stick","photo"]), cls:R(["Monday and Wednesday","Tuesday and Thursday","Saturday morning"])},
      {what:"tailoring training", place:"women's centre", fee:R([1500, 2500, 4000]), item:R(["tape measure","notebook","copy of your ID card"]), cls:R(["Monday and Friday","Wednesday afternoon","Thursday and Saturday"])},
      {what:"English club", place:"library", fee:R([500, 1000, 1500]), item:R(["dictionary","pen and notebook","photo"]), cls:R(["Tuesday evening","Friday afternoon","Sunday afternoon"])}
    ]);
    const lines = [
      [clerk, `Good morning. Welcome to the ${S.place}. How can I help you?`],
      [g, `Hello. I'd like to register for the ${S.what}, please.`],
      [clerk, `Of course. Can I have your full name?`],
      [g, `Yes, it's ${first} ${sur}.`],
      [clerk, `How do you spell your surname?`],
      [g, `It's ${spelled.replace(/-/g, ", ")}.`],
      [clerk, `Thank you. And a phone number, please?`],
      [g, `Sure. It's ${sayDigits(phone.slice(0, 4))}, ${sayDigits(phone.slice(4, 7))}, ${sayDigits(phone.slice(7))}.`],
      [clerk, `Where do you live in the camp?`],
      [g, `In block ${block.split("").join(", ")}.`],
      [clerk, `Good. Classes start on the ${ORD(wrongDay)} of ${month}.`],
      [g, `The ${ORD(wrongDay)}? I thought it was later.`],
      [clerk, `Oh, sorry, you're right. I'm looking at last year's list. They start on the ${ORD(day)} of ${month}, on ${S.cls}.`],
      [g, `How much does it cost?`],
      [clerk, `The full price is ${fr(S.fee * 2)} francs, but for young people under twenty-five it's half price, so ${fr(S.fee)} francs.`],
      [g, `That's fine. Do I need to bring anything?`],
      [clerk, `Just a ${S.item} on the first day.`]
    ];
    const fields = [
      {label:"Surname", ans:[sur], spell:true},
      {label:"Phone number", ans:[phone, phone.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")], num:true},
      {label:"Address: block", ans:[block, block.replace(/(\w)(\d)/, "$1 $2")]},
      {label:"Start date", ans:[`${day} ${month}`, `${ORD(day)} ${month}`, `${month} ${day}`, `${month} ${ORD(day)}`, `${day}/${MONTHS.indexOf(month) + 1}`], trap:`The first date (${ORD(wrongDay)}) was a mistake. The speaker corrected it.`},
      {label:"Fee (francs)", ans:[String(S.fee), fr(S.fee)], num:true, trap:`${fr(S.fee * 2)} is the full price; young people pay half.`},
      {label:"Bring on the first day: a", ans:[S.item, S.item.replace(/^copy of your /, "")]}
    ];
    const use = level === "A" ? [0, 1, 4] : fields.map((_, i) => i);
    return {kind:"form", title:`Registration: ${S.what}`, intro:`You will hear someone registering for a ${S.what}. Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.`,
      lines, fields:use.map(i => fields[i]), plays:level === "A" ? 2 : 1};
  }

  // ---------- Announcements (generated) ----------
  function genAnnounce(){
    const [d1, d2] = ["Monday","Tuesday","Wednesday","Thursday","Friday"].sort(() => Math.random() - 0.5);
    const T = R([
      {who:"f", title:"Library announcement", text:[`Good afternoon, everyone. This is a short announcement from the camp library.`,
        `As many of you know, the reading room has been very crowded in the evenings. From next week, the library will stay open until eight p.m. instead of six, from ${d1} to Friday.`,
        `However, because of repairs to the roof, the reading room will be closed all day on ${d2}. Books can still be returned at the side door.`,
        `Finally, if you want to borrow exam preparation books, please sign up at the desk, because we only have five copies and they can be kept for one week only.`],
        qs:[{q:"What is the main purpose of the announcement?", opts:["To explain changes to the library's opening","To ask people to repair the roof","To advertise new exam books"], ans:0, why:"Most of it is about new hours, a closed day and borrowing rules."},
            {q:`What will happen on ${d2}?`, opts:["The library will close at six","The reading room will be closed","Exam books will arrive"], ans:1, why:`"The reading room will be closed all day on ${d2}."`},
            {q:"Why must students sign up for exam books?", opts:["The books are expensive","There are only a few copies","The books are new"], ans:1, why:"\"We only have five copies.\""},
            {q:"What can people still do during the repairs?", opts:["Study in the reading room","Return books at the side door","Use the computers"], ans:1, why:"\"Books can still be returned at the side door.\""}]},
      {who:"m", title:"Football tournament", text:[`Attention, please. This is an update about the youth football tournament.`,
        `Because of the heavy rain, the field near the school is too muddy, so the matches planned for ${d1} have been moved to ${d2}.`,
        `Teams should arrive thirty minutes before their first match, not fifteen as we said before, so that the referees can check the players' cards.`,
        `And one more thing: every player must bring a water bottle. There will be no water point at the field this year.`],
        qs:[{q:"Why have the matches been moved?", opts:["The referees are ill","The field is too muddy","There is no water"], ans:1, why:"\"Because of the heavy rain, the field… is too muddy.\""},
            {q:"When should teams arrive now?", opts:["Fifteen minutes early","Thirty minutes early","At the start of the match"], ans:1, why:"\"Thirty minutes before… not fifteen as we said before.\" A correction."},
            {q:"Why must teams arrive early?", opts:["To warm up","So their cards can be checked","To collect water"], ans:1, why:"\"So that the referees can check the players' cards.\""},
            {q:"What will players probably do?", opts:["Bring their own water","Buy water at the field","Play without water"], ans:0, why:"\"Every player must bring a water bottle. There will be no water point.\""}]},
      {who:"f", title:"Health centre notice", text:[`Hello, this is a message from the health centre.`,
        `Next week there will be a free vaccination day for children under five. It will take place on ${d1}, from nine in the morning until one in the afternoon.`,
        `Parents must bring the child's health card. If the card has been lost, please come to the centre before ${d2} to get a new one, because it cannot be done on the day.`,
        `Please note that adults will not be seen for normal consultations that morning.`],
        qs:[{q:"Who is the vaccination day for?", opts:["Adults","Children under five","School students"], ans:1, why:"\"For children under five.\""},
            {q:"What should parents do if they have lost the card?", opts:["Come on the vaccination day","Come before " + d2,"Bring a photo"], ans:1, why:`"Come to the centre before ${d2} to get a new one."`},
            {q:"What can we infer about adults that morning?", opts:["They must wait until the afternoon for normal care","They can get vaccinated too","They must bring a card"], ans:0, why:"Adults won't be seen that morning, so they must come later."}]}
    ]);
    return {kind:"announce", title:T.title, intro:"You will hear an announcement ONCE. Read the questions first.", lines:T.text.map(x => [T.who, x]), qs:T.qs, plays:1};
  }

  // ---------- Choose a response: hear one line, choose the best reply ----------
  const RESP = {
    B:[
      {who:"f", say:"Do you mind if I open the window?", opts:["Not at all, go ahead.","Yes, it's open.","I don't mind the window."], ans:0, why:"'Do you mind…?' — 'Not at all' means you can."},
      {who:"m", say:"I'm afraid the bus has already left.", opts:["Great, let's get on it.","Oh no. When is the next one?","I'm not afraid of buses."], ans:1, why:"'I'm afraid…' gives bad news politely; ask about the next one."},
      {who:"f", say:"Would you like me to help you carry that?", opts:["Yes, I would like it.","That's very kind, thanks.","No, I'm carrying."], ans:1, why:"Accept an offer politely: 'That's very kind.'"},
      {who:"m", say:"How long have you been learning English?", opts:["Since two years.","For about two years.","Two years ago."], ans:1, why:"'How long have you…?' needs 'for + time'."},
      {who:"f", say:"I can't make it to the meeting tomorrow.", opts:["No problem, I'll send you the notes.","Yes, I made it.","The meeting is tomorrow."], ans:0, why:"'Can't make it' = can't come."},
      {who:"m", say:"Could you tell me where the clinic is?", opts:["Yes, I could.","Sure, it's next to the school.","The clinic is a building."], ans:1, why:"A request for directions needs directions."},
      {who:"f", say:"Why don't we study together tonight?", opts:["Because I'm busy.","Good idea! What time?","We don't study."], ans:1, why:"'Why don't we…?' is a suggestion, not a real 'why' question."},
      {who:"m", say:"I've lost my student card.", opts:["Congratulations!","You should report it at the office.","I have a card too."], ans:1, why:"Give helpful advice."},
      {who:"f", say:"Sorry I'm late. The road was flooded.", opts:["Don't worry, we've only just started.","Yes, you are late.","The road is wet."], ans:0, why:"Reassure the person."},
      {who:"m", say:"Have you finished the assignment yet?", opts:["Not yet, I'm still working on it.","Yes, I'm finishing.","I finish it tomorrow."], ans:0, why:"'Not yet' answers 'yet' questions."},
      {who:"f", say:"Is this seat taken?", opts:["No, please sit down.","Yes, I took it.","The seat is here."], ans:0, why:"'Is it taken?' — 'No' means it's free."},
      {who:"m", say:"Thanks so much for your help today.", opts:["You're welcome. Any time.","Yes, I helped.","Thanks to you too much."], ans:0, why:"The usual reply to thanks."}
    ],
    C:[
      {who:"f", say:"I was wondering whether you could take a look at my essay before Friday.", opts:["I'd be happy to. Could you send it by Wednesday?","I wonder too.","Friday is a good day for essays."], ans:0, why:"An indirect request; agree and set a practical condition."},
      {who:"m", say:"Honestly, I'm not convinced the new timetable is an improvement.", opts:["Really? What's the problem with it?","Yes, it's a timetable.","I'm convinced you are honest."], ans:0, why:"He doubts it; ask for his reasons."},
      {who:"f", say:"Professor Bizimana's office hours have been moved, by the way.", opts:["Oh, when are they now?","By the way, I moved.","The professor has an office."], ans:0, why:"'By the way' adds new information; ask for the details."},
      {who:"m", say:"You couldn't lend me your notes from Monday's lecture, could you?", opts:["Sure, I'll bring them tomorrow.","No, I couldn't lend.","Monday's lecture was long."], ans:0, why:"A tentative request ('You couldn't…, could you?') — agree to help."},
      {who:"f", say:"I'd rather we didn't leave the presentation until the last minute again.", opts:["Fair enough. Shall we start on Saturday?","I'd rather leave it.","The last minute is sixty seconds."], ans:0, why:"She's suggesting starting early; agree and propose a time."},
      {who:"m", say:"So the deadline's been extended? That's a relief.", opts:["Yes, but only by two days, so we still need to hurry.","A relief is a help.","The deadline is extended relief."], ans:0, why:"Confirm and add a realistic detail."},
      {who:"f", say:"I'm torn between studying nursing and teaching.", opts:["What do you enjoy more about each?","Torn clothes can be repaired.","Nursing is torn."], ans:0, why:"'Torn between' = can't decide; help her think."},
      {who:"m", say:"It's not that I don't want to help — I'm just stretched a bit thin this week.", opts:["I understand. Maybe next week, then?","You look thin.","So you don't want to help."], ans:0, why:"'Stretched thin' = too busy; he does want to help."},
      {who:"f", say:"Wasn't the guest speaker supposed to be here by now?", opts:["Yes, I think she's been delayed.","No, she wasn't a speaker.","The speaker is a guest."], ans:0, why:"A negative question showing surprise; respond to the situation."},
      {who:"m", say:"I'll believe it when I see it.", opts:["You don't think they'll really fix the road?","You can see it now.","Believe it, please."], ans:0, why:"An idiom for doubt; check the meaning."}
    ]
  };
  function genResponds(level, n){ const pool = RESP[level === "C" ? "C" : "B"]; return pool.slice().sort(() => Math.random() - 0.5).slice(0, n).map(x => Object.assign({kind:"respond", title:"Choose the best reply", plays:1}, x)); }

  // ---------- Listen and Type sentences ----------
  const TYPE_B = ["The training was supposed to start on Monday, but it has been postponed until next week.",
    "If you can't come to the meeting, please let the secretary know by Thursday.",
    "Although the market is further away, the prices there are much lower.",
    "Students who arrive late will not be allowed to take the exam.",
    "We were going to walk, but it started raining, so we took the bus instead.",
    "The nurse asked me to come back on Tuesday with my health card.",
    "Before you leave, make sure you have switched off all the computers.",
    "She has been volunteering at the library for almost two years."];
  const TYPE_C = ["Despite the delays, the committee managed to finish the project ahead of schedule.",
    "The results suggest that young people learn faster when lessons are connected to real life.",
    "Had we known about the storm, we would have postponed the match.",
    "It is widely believed that access to clean water reduces illness significantly.",
    "Not only did the scheme create jobs, but it also improved relations between neighbours.",
    "The lecturer emphasised that correlation does not necessarily imply causation."];

  // ---------- Academic talks ----------
  const LECT = [
    {title:"Talk: How solar lamps changed evening study", who:"f", text:[
      "Good morning. Today I want to look at a small technology that has had a surprisingly large impact: the solar lamp.",
      "First, some background. Until about ten years ago, most families in rural East Africa used kerosene for light. Kerosene is expensive, and the smoke is a serious health risk, especially for children.",
      "Then, in the early twenty-tens, cheap solar lamps arrived. A basic lamp costs roughly the same as two months of kerosene, so it pays for itself very quickly.",
      "Now, the most interesting finding concerns education. One study followed four hundred students and found that those with solar lamps studied, on average, an extra hour each evening. Their exam results improved, but, and this is important, mainly in subjects that need a lot of reading, such as history and languages.",
      "However, there are problems. Many lamps break after two or three years, and there are very few people trained to repair them. So the challenge for the next decade is not inventing better lamps, but building local repair skills.",
      "To sum up, the solar lamp is cheap, healthy and good for learning, but only if it can be kept working."],
     notes:[{label:"Before solar lamps, most families used", ans:["kerosene"]},
            {label:"A basic lamp costs about the same as ___ of kerosene", ans:["two months","2 months"]},
            {label:"Students with lamps studied an extra ___ each evening", ans:["hour","one hour","an hour","1 hour"]},
            {label:"Results improved most in subjects that need a lot of", ans:["reading"]},
            {label:"Main future challenge: building local ___ skills", ans:["repair","repairing"]}],
     qs:[{q:"How is the talk organised?", opts:["Background, a finding, problems, conclusion","A story, then a list of products","Two opposing opinions"], ans:0, why:"First background, then the study, then problems, then 'to sum up'."},
         {q:"What does the speaker suggest about the future?", opts:["Better lamps must be invented","Training repairers matters more than new inventions","Kerosene will come back"], ans:1, why:"'The challenge… is not inventing better lamps, but building local repair skills.'"}]},
    {title:"Talk: Why we forget, and how to remember", who:"m", text:[
      "Hello everyone. Today's topic is memory, and in particular why we forget things we have just learned.",
      "In the eighteen-eighties, a German researcher called Hermann Ebbinghaus tested his own memory using lists of nonsense words. He discovered what we now call the forgetting curve: without review, we lose more than half of new information within a day.",
      "The good news is that the curve can be flattened. The key technique is called spaced repetition. Rather than studying something many times in one evening, you review it after one day, then after three days, then after a week.",
      "A second technique is retrieval practice, which simply means testing yourself instead of re-reading. Surprisingly, students often feel that re-reading works better, because the text feels familiar. But familiarity is not the same as memory.",
      "So, in practical terms: study a little, test yourself, and come back to it later. Short, regular sessions beat one long session."],
     notes:[{label:"Ebbinghaus tested his memory with lists of ___ words", ans:["nonsense"]},
            {label:"Without review, we lose more than ___ of new information in a day", ans:["half","50%","50 percent"]},
            {label:"Technique 1: ___ repetition", ans:["spaced"]},
            {label:"Technique 2: retrieval practice = ___ yourself", ans:["testing","test"]}],
     qs:[{q:"Why do students prefer re-reading, according to the speaker?", opts:["It is faster","The text feels familiar","Teachers recommend it"], ans:1, why:"'The text feels familiar. But familiarity is not the same as memory.'"},
         {q:"What is the speaker's main advice?", opts:["Study for long sessions","Review in short, regular sessions and test yourself","Learn nonsense words"], ans:1, why:"'Short, regular sessions beat one long session.'"}]},
    {title:"Talk: Water harvesting on hillsides", who:"f", text:[
      "Good afternoon. In this short talk I'll explain how farmers on steep hillsides can collect and store rainwater.",
      "The problem is simple: when heavy rain falls on a slope, most of it runs straight down, taking the best soil with it. Paradoxically, the same fields may be dry a few weeks later.",
      "The traditional solution is terracing, which means cutting flat steps into the hill. Terraces slow the water down so that it soaks into the ground. They are effective, but building them requires a great deal of labour.",
      "A cheaper option is to dig small pits, about half a metre deep, along the slope and fill them with compost. Each pit catches water and feeds the plants around it. Farmers who tried this reported maize harvests up to thirty percent larger.",
      "Of course, no single method suits every farm. The choice depends on the steepness of the land, the type of soil and how many people can help."],
     notes:[{label:"Rain running down a slope removes the best", ans:["soil"]},
            {label:"Traditional solution: ___ (flat steps)", ans:["terracing","terraces"]},
            {label:"Disadvantage of terraces: they need a lot of", ans:["labour","labor","work"]},
            {label:"Pits are filled with", ans:["compost"]},
            {label:"Maize harvests up to ___ larger", ans:["30%","thirty percent","30 percent","thirty per cent"]}],
     qs:[{q:"What does 'paradoxically' introduce?", opts:["A surprising contrast","A definition","An example"], ans:0, why:"The fields flood, yet later they are dry: an unexpected contrast."},
         {q:"What is the speaker's conclusion?", opts:["Pits are always best","The best method depends on each farm","Terraces are too old-fashioned"], ans:1, why:"'No single method suits every farm. The choice depends on…'"}]}
  ];

  // ---------- Interactive listening: choose your replies, then summarise ----------
  const INTER = [
    {title:"Asking a lecturer about a deadline", scene:"You are a student. You go to see your lecturer, Ms Talia, about your research project.", who:"f", turns:[
      {say:"Hello, come in. What can I do for you?", opts:["I wanted to ask about the project deadline.","I'm doing very well, thank you.","Yes, I can do it."], ans:0},
      {say:"Ah, yes. It's due next Friday. Is there a problem?", opts:["My laptop broke last week, and I lost part of my work.","Friday is my favourite day.","No, there isn't a deadline."], ans:0},
      {say:"I'm sorry to hear that. How much have you lost?", opts:["About half of my data analysis, but I still have my notes.","I lost it on Tuesday.","Only my laptop."], ans:0},
      {say:"Well, I can give you an extra week, but you'll need to fill in an extension form today.", opts:["Thank you so much. Where can I get the form?","An extra week is too long.","I don't like forms."], ans:0},
      {say:"At the faculty office. And next time, please save a copy of your work online.", opts:["I will, I've learned my lesson.","The office is closed.","I always lose things."], ans:0}],
     sumModel:"I went to see my lecturer about my project deadline, which is next Friday, because my laptop broke and I lost about half of my data analysis. She agreed to give me an extra week, but I have to fill in an extension form at the faculty office today. She also advised me to save a copy of my work online in future.",
     sumPts:[["laptop broke / lost work", /\b(laptop|computer)\b.*\b(broke|broken|lost)|\blost\b.*\b(work|data)\b/i], ["extra week / extension", /\b(extra week|one more week|extension|extend|more time)\b/i],
             ["fill in a form at the office", /\bform\b/i], ["save a copy online next time", /\b(save|copy|backup|back up)\b/i]]},
    {title:"Joining a volunteer group", scene:"You want to join a volunteer group that teaches children to read. You talk to the organiser, Rowan.", who:"m", turns:[
      {say:"Hi there! Are you here about the reading project?", opts:["Yes, I'd like to volunteer.","No, I can read.","The project is reading."], ans:0},
      {say:"Great. Have you worked with children before?", opts:["Yes, I helped at a Sunday school for a year.","Children are young.","I worked before children."], ans:0},
      {say:"That's useful. We meet on Tuesdays and Thursdays after school. Would that suit you?", opts:["Thursdays are fine, but on Tuesdays I have a class.","I suit Tuesdays.","After school is late."], ans:0},
      {say:"No problem. Lots of volunteers only come once a week. There's a short training session first, though.", opts:["When is the next one?","I don't need training.","Training is short."], ans:0},
      {say:"This Saturday at ten, in the library. Bring a notebook.", opts:["Perfect, I'll see you there.","Saturday is far.","I have a library."], ans:0}],
     sumModel:"I spoke to Rowan, the organiser, because I want to volunteer for the reading project that teaches children to read. I told him I have a year of experience at a Sunday school. The group meets on Tuesdays and Thursdays, but I can only come on Thursdays because I have a class on Tuesdays. Before starting, I must attend a training session this Saturday at ten in the library and bring a notebook.",
     sumPts:[["volunteer for the reading project", /\b(volunteer|reading project|teach(ing)? children)\b/i], ["experience at Sunday school", /\b(sunday school|experience|worked with children)\b/i],
             ["only Thursdays (class on Tuesdays)", /\bthursday/i], ["training on Saturday at the library", /\b(saturday|training)\b/i]]}
  ];

  // ---------- Discussions: who says what ----------
  const DISC = [
    {title:"Discussion: planning a survey", lines:[
      ["f","So, for our project, I think we should interview people at the market. That's where we'll find the most variety."],
      ["m","Maybe, but people at the market are busy. They won't want to answer twenty questions. I'd prefer to use a written questionnaire at the youth centre."],
      ["f","A questionnaire is easier to analyse, I agree. But young people at the centre will all give similar answers."],
      ["m","That's a fair point. What if we do both? A short questionnaire at the centre, and five or six longer interviews at the market."],
      ["f","Good. And let's keep the questionnaire to ten questions at most. Twenty was far too many."],
      ["m","Agreed. I'll write the first draft tonight, and you can check it tomorrow."]],
     match:[{s:"prefers a written questionnaire at first", ans:"m"}, {s:"worries the answers will be too similar", ans:"f"}, {s:"suggests combining both methods", ans:"m"}, {s:"says twenty questions is too many", ans:"f"}],
     two:{q:"Which TWO things do they finally agree on?", opts:["Using both methods","Interviewing only at the market","A questionnaire of ten questions or fewer","Twenty questions","Not doing interviews"], ans:[0, 2]}}
  ];

  return {genForm, genAnnounce, genResponds, TYPE_B, TYPE_C, LECT, INTER, DISC, R};
})();

// ---------- the session builder: a real mix of task types for each level ----------
function llBuild(band){
  const D = LL_DATA, tasks = [], seen = (() => { try { return new Set(JSON.parse(localStorage.getItem("sautilearn-ll-seen") || "[]")); } catch(e){ return new Set(); } })();
  const fresh = (pool, key) => { const f = pool.filter(x => !seen.has(key(x))); return (f.length ? f : pool).slice().sort(() => Math.random() - 0.5); };
  if (band === "A"){
    const clips = LX.buildSet("A").qs;
    clips.slice(0, 3).forEach(c => tasks.push({kind:"type", title:"Listen and type", who:c.who, text:c.audio, plays:2}));
    clips.slice(3, 6).forEach(c => tasks.push({kind:"clip", title:"Listen and choose", who:c.who, audio:c.audio, q:c.q, opts:c.opts, ans:c.ans, why:c.why, plays:2}));
    tasks.push(D.genForm("A"));
  } else if (band === "B"){
    tasks.push(D.genForm("B"));
    D.genResponds("B", 4).forEach(x => tasks.push(x));
    tasks.push(D.genAnnounce());
    fresh(D.TYPE_B, x => x).slice(0, 2).forEach(s => tasks.push({kind:"type", title:"Listen and type", who:Math.random() < 0.5 ? "f" : "m", text:s, plays:2}));
  } else {
    const lec = fresh(D.LECT, x => x.title)[0];
    tasks.push({kind:"lecture", title:lec.title, intro:"You will hear a short academic talk ONCE. Read the notes and questions first. Write NO MORE THAN TWO WORDS AND/OR A NUMBER.", lines:lec.text.map(x => [lec.who, x]), fields:lec.notes, qs:lec.qs, plays:1});
    D.genResponds("C", 3).forEach(x => tasks.push(x));
    if (Math.random() < 0.5){
      const it = fresh(D.INTER, x => x.title)[0];
      tasks.push(Object.assign({kind:"interact", plays:1}, it));
    } else {
      const pool = D.DISC.concat(PACK_DISC());
      const d = Math.random() < 0.5 ? fresh(pool, x => x.title)[0] : null;
      if (d) tasks.push({kind:"discuss", title:d.title, intro:"You will hear two students ONCE. Who says what?", lines:d.lines, match:d.match, two:d.two, plays:1});
      else { const s = LX.buildSet("C"); tasks.push({kind:"discuss", title:s.title, intro:"You will hear a conversation ONCE. Then answer the questions.", lines:s.lines, qs:s.qs, plays:1}); }
    }
    fresh(D.TYPE_C, x => x).slice(0, 1).forEach(s => tasks.push({kind:"type", title:"Listen and type", who:"m", text:s, plays:2}));
  }
  try { const keys = [...seen, ...tasks.map(t => t.title === "Listen and type" ? t.text : t.title)].slice(-300); localStorage.setItem("sautilearn-ll-seen", JSON.stringify(keys)); } catch(e){}
  return tasks;
}
const PACK_DISC = () => ((LX.PACK().D) || []);

// ---------- marking helpers ----------
const llNorm = s => String(s || "").toLowerCase().replace(/[’']/g, "'").replace(/\b(the|a|an)\b/g, " ").replace(/[^a-z0-9%/ ]+/g, " ").replace(/\s+/g, " ").trim();
const llNum = s => llNorm(s).replace(/\b(\d+)(st|nd|rd|th)\b/g, "$1").replace(/ per ?cent\b| percent\b/g, "%").replace(/(\d) (?=\d)/g, "$1").replace(/,/g, "");
function editDist(a, b){ const m = a.length, n = b.length, d = Array.from({length:m + 1}, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
const WORDNUM = {zero:0, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10, twenty:20, thirty:30, fifty:50};
function llMarkGap(given, field){
  // 1 = right, 0.5 = right idea but spelling slip (never for names spelled out), 0 = wrong; exam answers must be spelled correctly
  const g0 = llNum(given).replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|fifty)\b/g, w => WORDNUM[w]);
  if (!g0) return 0;
  if (field.ans.some(a => llNum(a).replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|fifty)\b/g, w => WORDNUM[w]) === g0)) return 1;
  if (g0.split(" ").length > 3) return 0;      // too many words: wrong in the exam
  if (!field.spell && !field.num && field.ans.some(a => { const a0 = llNorm(a); return a0.length >= 5 && editDist(a0, g0) === 1; })) return 0.5;
  return 0;
}
function llTypeScore(said, target){
  const a = wordsOf(said), b = wordsOf(target); if (!b.length) return 0;
  return Math.max(0, Math.min(1, lcs(a, b) / Math.max(a.length, b.length)));
}

// ---------- Listening Lab: running a session ----------
let LL = null;
const LL_SEC = {type:60, clip:40, respond:25, interactTurn:25, summary:75};
function llStart(band){
  integReset();
  LL = {band, tasks:llBuild(band), ti:0, score:[], late:0, startAt:Date.now()};
  llEnter(); go("ll"); window.scrollTo(0, 0);
}
function llTask(){ return LL.tasks[LL.ti]; }
function llEnter(){
  const k = llTask(); LL.st = {plays:0, sel:null, typed:"", ans:{}, mcs:{}, match:{}, two:[], stage:"", turn:0, turnSel:null, turnFb:false, turnRight:0, notes:"", summary:""};
  const s = LL.st;
  if (k.kind === "type" || k.kind === "clip"){ s.stage = "answer"; llClock(LL_SEC[k.kind]); }
  else if (k.kind === "respond"){ s.stage = "answer"; llClock(LL_SEC.respond); setTimeout(() => llPlay(), 350); }
  else if (k.kind === "interact"){ s.stage = "scene"; LL.end = 0; }
  else { s.stage = "preview"; llClock(30); }   // reading time before the recording, like in exams
}
function llClock(sec){ LL.end = sec ? Date.now() + sec * 1000 : 0; LL.warned = false; startClock(); }
function llAudioLines(k){ return k.lines || [[k.who || "f", k.text || k.audio || k.say]]; }
function llPlay(){
  const k = llTask(), s = LL.st;
  if (s.playing) return;
  const maxP = S.examOnce ? 1 : k.plays;
  if (s.plays >= maxP){ toast(t(maxP === 1 ? "onceOnly" : "twoPlays")); return; }
  s.plays++; s.playing = true;
  if (s.stage === "preview"){ s.stage = "playing"; LL.end = 0; }
  render();
  const lines = k.kind === "interact" ? [[k.who, k.turns[s.turn].say]] : llAudioLines(k);
  playLines(lines, (who, i) => { s.line = i + 1; document.querySelectorAll(".spk").forEach(el => el.classList.toggle("on", el.dataset.who === who)); const n = document.getElementById("lln"); if (n) n.textContent = t("lineOf", {a:i + 1, b:lines.length}); },
    ok => {
      if (!LL || llTask() !== k) return;
      s.playing = false; if (!ok) s.noAudio = true;
      if (s.stage === "playing"){ s.stage = "after"; llClock(30 + 8 * llQCount(k)); }
      if (k.kind === "interact" && s.stage === "turn"){ llClock(LL_SEC.interactTurn); }
      render();
    });
}
function llQCount(k){ return (k.fields || []).length + (k.qs || []).length + (k.match || []).length + (k.two ? 1 : 0); }
function llTimeUp(){ const k = llTask(), s = LL.st; LL.end = 0; LL.late++; toast(t("timeUpQ"));
  if (k.kind === "interact"){ if (s.stage === "turn" && !s.turnFb) llTurnCheck(); else if (s.stage === "summary") llCheck(); return; }
  if (s.stage === "preview"){ llPlay(); return; }
  if (s.stage === "playing") return;
  if (!s.checked) llCheck(); }
// mark the current task
function llCheck(){
  const k = llTask(), s = LL.st; if (s.checked) return;
  llReadInputs();
  let got = 0, max = 0; const rev = [];
  if (k.kind === "type"){ const sc = llTypeScore(s.typed, k.text); got = sc; max = 1; rev.push({ok:sc >= 0.95, part:sc > 0 && sc < 0.95, q:t("llTyped"), you:s.typed || "—", right:k.text}); }
  else if (k.kind === "clip" || k.kind === "respond"){ const ok = s.sel === k.ans; got = ok ? 1 : 0; max = 1; rev.push({ok, q:k.q || ("🔊 " + k.say), you:s.sel == null ? "—" : k.opts[s.sel], right:k.opts[k.ans], why:k.why}); }
  else if (k.kind === "interact"){
    got += s.turnRight; max += k.turns.length;
    const pts = k.sumPts.map(p => p[1].test(s.summary)); const nW = wordsOf(s.summary).length;
    const mk = (s.summary.split(/(?<=[.!?])\s+/).filter(Boolean)).reduce((a, x) => a + findMistakes(x, true).filter(m => m.key !== "capitals").length, 0);
    const cover = pts.filter(Boolean).length / pts.length, lang = Math.max(0, Math.min(1, nW / 40)) * Math.max(0.2, 1 - 0.25 * mk);
    got += 2 * (0.6 * cover + 0.4 * lang); max += 2;
    s.sumPts = pts; s.sumMk = mk; s.sumW = nW;
    rev.push({ok:cover >= 0.75 && mk <= 1, part:cover > 0, q:t("llSummary"), you:s.summary || "—", right:k.sumPts.map(p => p[0]).join(" · ")});
  } else {
    (k.fields || []).forEach((f, i) => { const m = llMarkGap(s.ans[i], f); got += m; max++; rev.push({ok:m === 1, part:m === 0.5, q:f.label, you:s.ans[i] || "—", right:f.ans[0], why:m === 0.5 ? t("llSpell") : f.trap || ""}); });
    (k.qs || []).forEach((q, i) => { const ok = s.mcs[i] === q.ans; got += ok ? 1 : 0; max++; rev.push({ok, q:q.q, you:s.mcs[i] == null ? "—" : q.opts[s.mcs[i]], right:q.opts[q.ans], why:q.why}); });
    (k.match || []).forEach((m, i) => { const ok = s.match[i] === m.ans; got += ok ? 1 : 0; max++; rev.push({ok, q:t("llWho") + " " + m.s, you:s.match[i] ? PARTNERS[s.match[i]].name : "—", right:PARTNERS[m.ans].name}); });
    if (k.two){ const hit = s.two.filter(x => k.two.ans.includes(x)).length - Math.max(0, s.two.length - 2); const sc = Math.max(0, hit) / 2; got += sc * 2; max += 2;
      rev.push({ok:sc === 1, part:sc === 0.5, q:k.two.q, you:s.two.map(x => k.two.opts[x]).join(" + ") || "—", right:k.two.ans.map(x => k.two.opts[x]).join(" + ")}); }
  }
  s.checked = true; s.got = got; s.max = max; s.rev = rev; LL.end = 0;
  LL.score.push({kind:k.kind, title:k.title, got, max, rev, transcript:k.kind === "interact" ? k.turns.map(x => [k.who, x.say]) : llAudioLines(k)});
  render();
}
function llReadInputs(){
  const s = LL.st;
  document.querySelectorAll("[data-llf]").forEach(el => s.ans[+el.dataset.llf] = el.value);
  const ty = document.getElementById("lltype"); if (ty) s.typed = ty.value;
  const su = document.getElementById("llsum"); if (su) s.summary = su.value;
  const no = document.getElementById("llnotes"); if (no) s.notes = no.value;
}
function llTurnCheck(){
  const k = llTask(), s = LL.st, tn = k.turns[s.turn];
  s.turnFb = true; if (s.turnSel === tn.ans) s.turnRight++; LL.end = 0; render();
}
function llNext(){
  const k = llTask(), s = LL.st;
  if (k.kind === "interact" && s.stage === "turn"){
    if (s.turn + 1 < k.turns.length){ s.turn++; s.turnSel = null; s.turnFb = false; s.plays = 0; render(); setTimeout(() => llPlay(), 300); return; }
    s.stage = "summary"; llClock(LL_SEC.summary); render(); return;
  }
  LL.ti++;
  if (LL.ti >= LL.tasks.length) return llFinish();
  llEnter(); render(); window.scrollTo(0, 0);
}
function llFinish(){
  LL.end = 0;
  const got = LL.score.reduce((a, x) => a + x.got, 0), max = LL.score.reduce((a, x) => a + x.max, 0) || 1;
  const pct = toBand(LL.band, got / max);
  LL.pct = pct; LL.got = Math.round(got * 10) / 10; LL.max = max;
  const by = {}; LL.score.forEach(x => { const b = by[x.kind] = by[x.kind] || {got:0, max:0}; b.got += x.got; b.max += x.max; }); LL.by = by;
  S.prxHist = S.prxHist || {}; (S.prxHist.listen = S.prxHist.listen || []).push({id:"lab" + LL.band, pct, date:today()}); S.prxHist.listen = S.prxHist.listen.slice(-30);
  if (S.results){ const old = S.results.listen; S.results.listen = Math.round(old * 0.8 + pct * 0.2); LL.newLvl = S.results.listen; }
  save(); earn(15); go("llDone"); window.scrollTo(0, 0);
}
const LL_KIND = {type:"llk_type", clip:"llk_clip", form:"llk_form", respond:"llk_respond", announce:"llk_announce", lecture:"llk_lecture", discuss:"llk_discuss", interact:"llk_interact"};

Object.assign(SCREENS, {
  ll(){
    const k = llTask(), s = LL.st, n = LL.tasks.length;
    const head = topBar({back:"llQuit", title:`🎧 ${t("llTitle")} · ${LL.ti + 1}/${n}`});
    const chip = `<div class="row"><span class="chip">${t("band" + LL.band)} · ${t(LL_KIND[k.kind])}</span><span class="grow"></span>${LL.end ? clockHTML("llclock", LL.end) : ""}</div>${bar(LL.ti / n * 100)}`;
    const maxP = S.examOnce ? 1 : k.plays;
    const playBtn = (label) => `<button class="btn play" data-a="llPlay" ${s.playing || s.plays >= maxP || s.checked ? "disabled" : ""}>🔊 ${label || t(s.plays ? "playAgain" : "play")}</button>
      <span class="muted small">${maxP === 1 ? t("onceOnlyShort") : t("playsLeft",{n:maxP - s.plays})}</span>`;
    const fb = s.checked ? `<div class="fb ${s.got >= s.max - 0.01 ? "good" : "no"}"><b>${s.got >= s.max - 0.01 ? "✓ " + t("good") : t("llGot",{a:Math.round(s.got * 10) / 10, b:s.max})}</b>
      ${s.rev.filter(r => !r.ok).map(r => `<p class="small">✗ <b>${esc(r.q)}</b><br>${t("youChose",{x:esc(r.you)})}<br>✅ ${esc(r.right)}${r.why ? `<br><span class="muted">${esc(r.why)}</span>` : ""}</p>`).join("")}
      ${k.kind !== "type" && k.kind !== "clip" ? `<details><summary class="small">${t("showText")}</summary><div class="passage small">${(k.kind === "interact" ? k.turns.map(x => [k.who, x.say]) : llAudioLines(k)).map(l => `<b>${PARTNERS[l[0]].name}:</b> ${esc(l[1])}`).join("<br>")}</div></details>`
        : `<p class="small muted">🗒 ${esc(k.text || k.audio)}</p>`}</div>` : "";
    const next = `<button class="btn primary big" data-a="llNext">${LL.ti + 1 >= n && !(k.kind === "interact" && s.stage === "turn") ? t("seeResults") : t("next") + " →"}</button>`;
    const checkBtn = (dis) => `<button class="btn primary big" data-a="llCheck" ${dis ? "disabled" : ""}>${t("check")}</button>`;
    let body = "", foot = "";
    if (k.kind === "type"){
      body = `<p class="q">${t("llTypeTask")}</p><div class="row" style="gap:8px">${playBtn()}</div>
        <textarea id="lltype" placeholder="${t("typeHere")}" ${s.checked ? "disabled" : ""}>${esc(s.typed)}</textarea>
        ${s.checked && s.got < 0.999 ? `<div class="card fm"><p class="fmlab">✍️ ${t("fmYouWrote")}</p><div class="fmtext">${s.typed.trim() ? diffHTML(s.typed, k.text, "old") : "—"}</div>
          <p class="fmlab">✅ ${t("llExact")}</p><div class="fmtext">${diffHTML(s.typed, k.text, "new")}</div><p class="small muted">${t("llTypeHow")}</p></div>` : ""}${fb}`;
      foot = s.checked ? next : checkBtn(false);
    } else if (k.kind === "clip"){
      body = `<div class="row" style="gap:8px">${playBtn()}</div><p class="q">${esc(k.q)}</p>${llOpts(k.opts, s.sel, s.checked ? k.ans : null, "llSel")}${fb}`;
      foot = s.checked ? next : checkBtn(s.sel === null);
    } else if (k.kind === "respond"){
      body = `<p class="q">${t("llRespTask")}</p><div class="row" style="gap:8px">${playBtn(s.plays ? t("played") : t("play"))}</div>
        ${s.plays ? llOpts(k.opts, s.sel, s.checked ? k.ans : null, "llSel") : `<p class="muted small">${t("llRespWait")}</p>`}${fb}`;
      foot = s.checked ? next : checkBtn(s.sel === null);
    } else if (k.kind === "interact"){
      const tn = k.turns[s.turn];
      const face = `<div class="dlg"><div class="spk ${s.playing ? "on" : ""}" data-who="${k.who}"><img src="${PARTNER_PHOTO[k.who]}" alt=""><b>${PARTNERS[k.who].name}</b></div></div>`;
      if (s.stage === "scene"){ body = `<div class="cue"><p class="q">🎭 ${esc(k.title)}</p><p class="small">${esc(k.scene)}</p><p class="small">${t("llInterTask",{n:k.turns.length})}</p></div>${face}`;
        foot = `<button class="btn primary big" data-a="llInterGo">▶ ${t("dlgStart")}</button>`; }
      else if (s.stage === "turn"){
        body = `${face}<p class="center muted small">${t("llTurn",{a:s.turn + 1, b:k.turns.length})}</p>
          ${s.playing ? `<p class="center"><span class="livebox"><span class="dot"></span> ${t("dlgListening")}</span></p>` : s.noAudio ? `<div class="passage small">${esc(tn.say)}</div>` : ""}
          ${!s.playing && s.plays ? `<p class="q">${t("llBestReply")}</p>${llOpts(tn.opts, s.turnSel, s.turnFb ? tn.ans : null, "llTurnSel")}` : ""}
          ${s.turnFb ? `<p class="small">${s.turnSel === tn.ans ? "✓ " + t("good") : "✗ " + t("llBetter")} <i>${esc(tn.opts[tn.ans])}</i></p>` : ""}`;
        foot = s.turnFb ? `<button class="btn primary big" data-a="llNext">${t("next")} →</button>` : `<button class="btn primary big" data-a="llTurnCheck" ${s.turnSel === null ? "disabled" : ""}>${t("check")}</button>`;
      } else {
        body = `<div class="cue"><p class="q">✍️ ${t("llSumTask")}</p><p class="small muted">${esc(k.scene)}</p></div>
          <textarea id="llsum" class="tall" placeholder="${t("writeHere")}" ${s.checked ? "disabled" : ""}>${esc(s.summary)}</textarea>
          ${s.checked ? `<div class="card"><p class="q">🔑 ${t("llKeyPts")}</p>${k.sumPts.map((p, i) => `<p class="small">${s.sumPts[i] ? "✓" : "✗ " + t("fm_point", {p:""})} ${esc(p[0])}</p>`).join("")}<p class="small muted">${t("wordsN",{n:s.sumW})} · ${t("errsN",{n:s.sumMk, a:Math.max(0, 100 - 25 * s.sumMk)})}</p></div>
            ${fullMarksCard({mode:"write", text:s.summary, typed:true, revise:{pts:k.sumPts, cov:s.sumPts, minW:40, kind:"summary", task:"Summarise this conversation: " + k.scene, level:"C1"}, todo:fullMarksTodo({mode:"write", kind:"short", text:s.summary, pts:k.sumPts, cov:s.sumPts, minW:40, errs:s.sumMk})})}` : ""}${fb}`;
        foot = s.checked ? next : checkBtn(false);
      }
    } else {
      // form / lecture / announce / discuss: preview → recording (heard once) → answer
      const lock = s.checked;
      const fields = (k.fields || []).map((f, i) => `<label class="formrow"><span class="small"><b>${i + 1}.</b> ${esc(f.label)}</span>
        <input type="text" data-llf="${i}" value="${esc(s.ans[i] || "")}" ${lock ? "disabled" : ""} autocomplete="off" autocapitalize="off"></label>`).join("");
      const base = (k.fields || []).length;
      const qs = (k.qs || []).map((q, i) => `<p class="q small">${base + i + 1}. ${esc(q.q)}</p>${llOpts(q.opts, s.mcs[i], lock ? q.ans : null, "llMc", i)}`).join("");
      const match = (k.match || []).map((m, i) => `<div class="formrow"><span class="small"><b>${base + i + 1}.</b> ${t("llWho")} ${esc(m.s)}</span><div class="row" style="gap:6px">${["f","m"].map(w => `<button class="chipbtn ${s.match[i] === w ? "on" : ""} ${lock && m.ans === w ? "right" : ""}" data-a="llMatch" data-v="${i}|${w}" ${lock ? "disabled" : ""}>${PARTNERS[w].name}</button>`).join("")}</div></div>`).join("");
      const two = k.two ? `<p class="q small">${esc(k.two.q)} <span class="muted">(${t("llChooseTwo")})</span></p><div class="opts">${k.two.opts.map((o, j) => `<button class="opt ${s.two.includes(j) ? "on" : ""} ${lock && k.two.ans.includes(j) ? "right" : ""}" data-a="llTwo" data-v="${j}" ${lock ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>` : "";
      const speakers = [...new Set(llAudioLines(k).map(l => l[0]))];
      const stage = `<div class="dlg">${speakers.map(w => `<div class="spk" data-who="${w}"><img src="${PARTNER_PHOTO[w]}" alt=""><b>${PARTNERS[w].name}</b></div>`).join("")}</div>`;
      const status = s.stage === "preview" ? `<p class="note small">📖 ${t("llPreview")}</p>`
        : s.stage === "playing" ? `<p class="center"><span class="livebox"><span class="dot"></span> ${t("dlgListening")}</span> <span class="muted small" id="lln"></span></p>`
        : s.noAudio && !lock ? `<p class="note small">${t("noAudioRead")}</p><div class="passage small">${llAudioLines(k).map(l => esc(l[1])).join("<br>")}</div>` : "";
      body = `<div class="cue"><p class="q">${esc(k.title)}</p><p class="small">${esc(k.intro || "")}</p></div>${stage}${status}
        ${s.stage === "preview" ? `<p class="muted small">${k.plays === 1 ? t("onceOnly") : t("playsLeft",{n:k.plays})}</p>` : ""}
        ${k.kind === "lecture" || k.kind === "discuss" ? `<textarea id="llnotes" placeholder="📝 ${t("notes")}" ${lock ? "disabled" : ""}>${esc(s.notes)}</textarea>` : ""}
        ${fields ? `<div class="card formcard">${fields}</div>` : ""}${qs}${match}${two}${fb}`;
      foot = lock ? next : s.stage === "preview" ? `<button class="btn primary big" data-a="llPlay">▶ ${t("dlgStart")}</button>` : checkBtn(s.stage === "playing");
    }
    return head + `<main>${chip}${body}</main><div class="foot">${foot}</div>`;
  },
  llDone(){
    const lv = levelOf(LL.pct), rows = Object.entries(LL.by).map(([k, v]) => `<div class="row"><span class="grow">${t(LL_KIND[k])}</span><b>${Math.round(v.got * 10) / 10}/${v.max}</b></div>${bar(v.got / v.max * 100)}`).join("");
    const weak = Object.entries(LL.by).sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max)[0];
    const wrong = LL.score.flatMap(x => x.rev.filter(r => !r.ok).map(r => Object.assign({task:x.title}, r))).slice(0, 12);
    return topBar({back:"openSkills", title:`🎧 ${t("llTitle")}`}) + `<main>
      <div class="overall"><span>${t("band" + LL.band)}</span><span class="num">${lv} · ${LL.pct}%</span>${bar(LL.pct)}<span class="small">${t("llRaw",{a:LL.got, b:LL.max})} · ${Math.round(LL.got / LL.max * 100)}% ${t("correctWord")}</span></div>
      <p class="small muted">${t("ladderNote_" + LL.band)}</p>
      ${LL.newLvl != null ? `<p class="note small">📈 ${t("levelUpdated",{skill:t("listen").toLowerCase(), lv:levelOf(LL.newLvl), pct:LL.newLvl})}</p>` : ""}
      ${integNote()}${LL.late ? `<p class="note small">⏰ ${t("lateN",{n:LL.late})}</p>` : ""}
      <div class="card"><p class="q">📊 ${t("llByType")}</p>${rows}</div>
      ${weak && weak[1].got < weak[1].max ? `<div class="card"><p class="q">🎯 ${t("llFocus")}</p><p class="small">${t("lltip_" + weak[0])}</p></div>` : ""}
      ${wrong.length ? `<div class="card"><p class="q">🔎 ${t("reviewAns")}</p>${wrong.map(r => `<div class="mk"><p class="small muted">${esc(r.task)}</p><p><b>✗ ${esc(r.q)}</b></p><p class="small">${t("youChose",{x:esc(r.you)})}</p><p class="small">✅ ${esc(r.right)}</p>${r.why ? `<p class="small muted">${esc(r.why)}</p>` : ""}</div>`).join("")}</div>` : ""}
      <div class="card"><p class="q">🗒 ${t("transcript")}</p>${LL.score.filter(x => x.transcript.length > 1).map(x => `<details><summary class="small">${esc(x.title)}</summary><div class="passage small">${x.transcript.map(l => `<b>${PARTNERS[l[0]].name}:</b> ${esc(l[1])}`).join("<br>")}</div></details>`).join("")}</div></main>
      <div class="foot"><button class="btn ghost" data-a="llAgain">${t("tryAnother")}</button><button class="btn primary" data-a="openSkills">${t("done")}</button></div>`;
  }
});
function llOpts(opts, sel, right, act, qi){
  return `<div class="opts">${opts.map((o, j) => { const cls = right != null ? (j === right ? "on right" : j === sel ? "wrong" : "") : (sel === j ? "on" : "");
    return `<button class="opt ${cls}" data-a="${act}" data-v="${qi != null ? qi + "|" : ""}${j}" ${right != null ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div>`;
}
Object.assign(A, {
  llPlay(){ llReadInputs(); llPlay(); },
  llCheck(){ llCheck(); },
  llNext(){ llNext(); },
  llSel(v){ LL.st.sel = +v; render(); },
  llMc(v){ const [i, j] = v.split("|").map(Number); llReadInputs(); LL.st.mcs[i] = j; render(); },
  llMatch(v){ const [i, w] = v.split("|"); llReadInputs(); LL.st.match[+i] = w; render(); },
  llTwo(v){ const s = LL.st, j = +v; llReadInputs(); s.two = s.two.includes(j) ? s.two.filter(x => x !== j) : s.two.concat(j).slice(-2); render(); },
  llTurnSel(v){ LL.st.turnSel = +v; render(); },
  llTurnCheck(){ llTurnCheck(); },
  llInterGo(){ const s = LL.st; s.stage = "turn"; render(); llPlay(); },
  llAgain(){ llStart(LL.band); },
  llQuit(){ if (DLG_PLAYING) DLG_PLAYING.stop(); if (LL) LL.end = 0; LL = null; go("skills"); }
});
document.addEventListener("input", e => { if (!LL || S.screen !== "ll") return; const el = e.target;
  if (el.dataset.llf !== undefined) LL.st.ans[+el.dataset.llf] = el.value; else if (el.id === "lltype") LL.st.typed = el.value; else if (el.id === "llsum") LL.st.summary = el.value; else if (el.id === "llnotes") LL.st.notes = el.value; });

// ---------- Level check: fresh questions every time ----------
// Each new level check adds newly made questions (listening clips, dictations, repeat-after-me, read aloud,
// reading questions from the practice texts, grammar fixes with new names, word order), and avoids
// questions the learner saw in recent checks. Like the big online tests, no two checks are the same.
const LV_OF_BAND = {A:"A2", B:"B1", C:"C1"};
const qKey = it => it.t + ":" + (it.audio || it.say || it.wrong || it.target || ((it.q || "") + "|" + String(it.text || "").slice(0, 40)) || it.prompt || "");
function freshItems(){
  const R = a => a[Math.floor(Math.random() * a.length)], N = ["Aline","Grace","Diane","Eric","Patrick","Samuel","Esther","Olivier"], P = ["market","school","library","clinic","youth centre","church"];
  const F = ["bananas","tomatoes","rice","beans","mangoes"], out = [];
  const add = (lv, o) => out.push(Object.assign({lv, gen:true, tag:o.tag || "gen"}, o));
  // listening: short clips with a question (2 plays), from the generator
  shuffle(LX.buildSet("A").qs).slice(0, 3).forEach(c => add("A2", {sk:"listen", t:"lc", tag:"details", audio:c.audio, q:c.q, opts:c.opts, ans:c.ans}));
  shuffle(LX.buildSet("B").qs).slice(0, 3).forEach(c => add("B1", {sk:"listen", t:"lc", tag:"details", audio:c.audio, q:c.q, opts:c.opts, ans:c.ans}));
  // dictation
  shuffle(LX.buildSet("A").qs).slice(0, 2).forEach(c => add("A2", {sk:"listen", t:"dict", tag:"dict", audio:c.audio}));
  shuffle(LL_DATA.TYPE_B).slice(0, 2).forEach(x => add(wordsOf(x).length <= 13 ? "B1" : "B2", {sk:"listen", t:"dict", tag:"dict", audio:x}));
  shuffle(LL_DATA.TYPE_C).forEach((x, i) => add(i % 2 ? "C2" : "C1", {sk:"listen", t:"dict", tag:"dict", audio:x}));
  // advanced listening: choose the best reply, and questions about short academic talks
  LL_DATA.genResponds("C", 10).forEach(x => add("C1", {sk:"listen", t:"lc", tag:"function", audio:x.say, q:"What is the best reply?", opts:x.opts, ans:x.ans}));
  LL_DATA.LECT.forEach(l => l.qs.forEach(q => add("C2", {sk:"listen", t:"lc", tag:"lecture", audio:l.text.join(" "), q:q.q, opts:q.opts, ans:q.ans, core:l.title + "|" + q.q})));
  // reading questions from the practice texts
  ["A", "B", "C"].forEach(bd => PRACTICE.read[bd].forEach(set => set.qs.filter(q => q.opts && !q.gap).forEach(q =>
    out.push({lv:bd === "B" ? R(["B1", "B2"]) : LV_OF_BAND[bd], gen:true, sk:"read", t:"rc", tag:"comp", text:set.text.replace("[GAP]", "…"), q:q.q, opts:q.opts, ans:q.ans}))));
  // speaking: repeat after me and read aloud
  shuffle(LX.buildSet("A").qs).slice(0, 2).forEach(c => add("A2", {sk:"speak", t:"repeat", tag:"pron", say:c.audio}));
  add("B1", {sk:"speak", t:"repeat", tag:"pron", say:R(LL_DATA.TYPE_B)});
  shuffle(LL_DATA.TYPE_C).slice(0, 3).forEach((x, i) => add(i ? "C1" : "C2", {sk:"speak", t:"repeat", tag:"pron", say:x}));
  ["A", "B", "C"].forEach(bd => { const set = R(PRACTICE.read[bd]); const ss = set.text.replace("[GAP]", "").split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(x => wordsOf(x).length >= 5 && wordsOf(x).length <= 22 && !/[A-Z]{4,}/.test(x));
    if (ss.length) add(LV_OF_BAND[bd], {sk:"speak", t:"aloud", tag:"pron", say:R(ss)}); });
  // writing: fix the mistake (new names, places and numbers each time)
  const n = R(N), n2 = R(N.filter(x => x !== n)), pl = R(P), fd = R(F), k = 2 + Math.floor(Math.random() * 6);
  [["A1", `${n} have a new phone.`, [`${n} has a new phone.`]],
   ["A2", `${n} go to the ${pl} every Saturday.`, [`${n} goes to the ${pl} every Saturday.`]],
   ["A2", `Yesterday ${n} buy some ${fd}.`, [`Yesterday ${n} bought some ${fd}.`]],
   ["A2", `${n} and ${n2} was at the ${pl}.`, [`${n} and ${n2} were at the ${pl}.`]],
   ["B1", `${n} didn't went to the ${pl} today.`, [`${n} didn't go to the ${pl} today.`, `${n} did not go to the ${pl} today.`]],
   ["B1", `There is many people at the ${pl}.`, [`There are many people at the ${pl}.`]],
   ["B1", `${n} can sings very well.`, [`${n} can sing very well.`]],
   ["B2", `If it will rain, we will stay at the ${pl}.`, [`If it rains, we will stay at the ${pl}.`]],
   ["B2", `I am living here since ${k} years.`, [`I have lived here for ${k} years.`, `I have been living here for ${k} years.`]],
   ["C1", `${n} suggested me to apply for the course.`, [`${n} suggested that I apply for the course.`, `${n} suggested that I should apply for the course.`, `${n} suggested applying for the course.`, `${n} suggested I apply for the course.`]],
   ["C1", `Despite of the rain, we went to the ${pl}.`, [`Despite the rain, we went to the ${pl}.`, `In spite of the rain, we went to the ${pl}.`]],
   ["C1", `I look forward to hear from you.`, [`I look forward to hearing from you.`]],
   ["C1", `${n} is used to wake up early.`, [`${n} is used to waking up early.`]],
   ["C1", `The number of students are increasing.`, [`The number of students is increasing.`]],
   ["C1", `${n} denied to take the money.`, [`${n} denied taking the money.`, `${n} denied having taken the money.`]],
   ["C2", `If I would have known, I would have come to the ${pl}.`, [`If I had known, I would have come to the ${pl}.`]],
   ["C2", `Neither of the students have finished the project.`, [`Neither of the students has finished the project.`]],
   ["C2", `Hardly I had arrived when it started to rain.`, [`Hardly had I arrived when it started to rain.`]],
   ["C2", `Not only she speaks English, but she also speaks French.`, [`Not only does she speak English, but she also speaks French.`]]
  ].forEach(([lv, wrong, answers]) => add(lv, {sk:"write", t:"fix", tag:"grammar", wrong, answers}));
  // writing: put the words in order (advanced sentences too)
  shuffle(LL_DATA.TYPE_C).filter(x => wordsOf(x).length <= 13).slice(0, 2).forEach(x => add("C1", {sk:"write", t:"build", tag:"order", words:shuffle(x.split(" ")), target:x}));
  shuffle(LX.buildSet("A").qs).filter(c => wordsOf(c.audio).length >= 4 && wordsOf(c.audio).length <= 9 && !/\?/.test(c.audio)).slice(0, 2).forEach(c => {
    const target = c.audio.split(/(?<=[.!?])\s+/)[0]; add("A2", {sk:"write", t:"build", tag:"order", words:shuffle(target.split(" ")), target}); });
  out.forEach(it => { it.b = LV_B[it.lv]; });
  const seenCore = new Set(), perText = {};
  return shuffle(out).filter(it => { const c = qCore(it); if (seenCore.has(c)) return false;
    seenCore.add(c); return true; });
}
function refreshBank(){
  for (let i = BANK.length - 1; i >= 0; i--) if (BANK[i].gen) BANK.splice(i, 1);
  try { freshItems().forEach(it => { it.id = BANK.length; BANK.push(it); }); } catch(e){}
}
const seenQ = () => new Set(S.seenQ || []);

const PRACTICE = {
read:{
 A:[
  {id:"rA1", title:"Notice at the youth centre", text:"FREE COMPUTER CLASS\nEvery Saturday from 9 am to 11 am at the youth centre.\nFor young people aged 15 to 25. Bring a notebook and a pen.\nThe class is free, but there are only 20 places. Write your name on the list at the office before Friday.",
   qs:[{q:"When is the class?", opts:["Every Friday","Every Saturday morning","Every evening"], ans:1, why:"The notice says: Every Saturday from 9 am to 11 am."},
       {q:"How much does the class cost?", opts:["Nothing","500 francs","1,000 francs"], ans:0, why:"\"The class is free.\" Free means you pay nothing."},
       {q:"What must you do before Friday?", opts:["Buy a computer","Write your name on the list","Bring a friend"], ans:1, why:"\"Write your name on the list at the office before Friday.\""},
       {q:"Why should you register early?", opts:["The class is very long","There are only 20 places","The office closes on Friday"], ans:1, why:"There are only 20 places, so late people may not get one."},
       {q:"Complete with ONE word from the notice: Bring a notebook and a ___.", gap:["pen"], why:"\"Bring a notebook and a pen.\""}]},
  {id:"rA2", title:"A message from Aline", text:"Hi Grace! I can't come to school tomorrow because my little brother is sick and my mother is at the market. Can you take notes in the English class for me? I will copy them on Thursday. Thank you so much! Aline",
   qs:[{q:"Why can't Aline go to school?", opts:["She is sick","She must look after her brother","She is at the market"], ans:1, why:"Her brother is sick and her mother is at the market, so Aline stays with him."},
       {q:"What does Aline ask Grace to do?", opts:["Take notes in English class","Visit her brother","Go to the market"], ans:0, why:"\"Can you take notes in the English class for me?\""},
       {q:"When will Aline copy the notes?", opts:["Tomorrow","On Thursday","Today"], ans:1, why:"\"I will copy them on Thursday.\""},
       {q:"Aline's mother is at home. (True / False / Not Given)", opts:["True","False","Not Given"], ans:1, why:"False: \"my mother is at the market\"."}]}
 ],
 B:[
  {id:"rB1", title:"Light after dark", text:"Two years ago, most families in the camp used candles or small kerosene lamps at night. They were expensive, smoky and dangerous. Today, many homes have small solar lamps. A charity gave the first 500 lamps, and a group of young people now repairs broken ones for a small fee. Students say they can study for two more hours every evening. However, some lamps stop working after the rainy season, so the repair group is training ten new members.",
   qs:[{q:"What is the main idea of the text?", opts:["Kerosene is cheaper than solar power","Solar lamps have changed evening life in the camp","Students do not like to study at night"], ans:1, why:"The whole text describes how solar lamps replaced candles and what changed."},
       {q:"Who repairs broken lamps?", opts:["The charity","A group of young people","The students' teachers"], ans:1, why:"\"A group of young people now repairs broken ones for a small fee.\""},
       {q:"What problem does the text mention?", opts:["Some lamps stop working after the rainy season","The lamps are too bright","Nobody wants the lamps"], ans:0, why:"The word \"However\" introduces the problem: some lamps stop working after the rainy season."},
       {q:"Why is the group training new members?", opts:["Because more lamps need repairs","Because the old members left","Because the charity asked them"], ans:0, why:"Lamps break after the rainy season, so more repairers are needed. This is inferred: the text says \"so\" the group is training new members."},
       {q:"The repair group fixes lamps for free. (True / False / Not Given)", opts:["True","False","Not Given"], ans:1, why:"False: they repair them \"for a small fee\"."},
       {q:"The charity plans to give more lamps next year. (True / False / Not Given)", opts:["True","False","Not Given"], ans:2, why:"Not Given: the text says nothing about future plans of the charity."},
       {q:"Complete with ONE word: Kerosene lamps were expensive, smoky and ___.", gap:["dangerous"], why:"\"They were expensive, smoky and dangerous.\""}]},
  {id:"rB3", title:"Saving groups (interactive reading)", text:"In many villages and camps, people who cannot get a bank loan join a savings group. Every week, each member puts the same small amount into a box. When the group has enough, it lends money to one member, who pays it back with a little interest. [GAP] At the end of the year, the box is opened and the savings, plus the interest, are shared among all the members. Because members know each other well, almost everyone pays back on time.",
   qs:[{q:"Choose the sentence that best fills [GAP].", opts:["The interest stays in the box and helps the savings grow.","Banks are open every day.","Some members prefer to play football."], ans:0, why:"The next sentence talks about savings 'plus the interest', so the gap must explain where the interest goes."},
       {q:"Complete with ONE word from the text: Each member puts the ___ amount into the box every week.", gap:["same"], why:"'Each member puts the same small amount into a box.'"},
       {q:"Why do people join savings groups?", opts:["They cannot get a bank loan","Banks pay more interest","It is required by law"], ans:0, why:"'People who cannot get a bank loan join a savings group.'"},
       {q:"Members never have to pay interest. (True / False / Not Given)", opts:["True","False","Not Given"], ans:1, why:"False: the borrower 'pays it back with a little interest'."},
       {q:"Why do almost all members pay back on time?", opts:["They know each other well","The bank checks them","The interest is very high"], ans:0, why:"'Because members know each other well…'"},
       {q:"Choose the best title.", opts:["Banking without a bank","How to open a bank account","The history of money"], ans:0, why:"The text explains how groups save and lend without banks."}]},
  {id:"rB2", title:"A scholarship email", text:"Dear applicant,\nThank you for applying for the Bright Future Scholarship. We are pleased to tell you that you have been shortlisted. The next step is an online interview on 14 March. Please confirm your attendance by replying to this email within five days. If you do not reply, we will assume you are no longer interested. You will need a quiet place, a phone or computer with internet, and a copy of your school certificate.\nKind regards,\nThe Selection Team",
   qs:[{q:"What does \"shortlisted\" mean here?", opts:["You have won the scholarship","You are one of the people chosen for the next step","Your application was too short"], ans:1, why:"After being shortlisted, \"the next step is an online interview\", so you were chosen for the next stage, not for the prize yet."},
       {q:"What must the applicant do within five days?", opts:["Send the school certificate","Reply to confirm","Do the interview"], ans:1, why:"\"Please confirm your attendance by replying to this email within five days.\""},
       {q:"What happens if the applicant does not reply?", opts:["They get another email","The team thinks they are not interested","The interview moves to April"], ans:1, why:"\"We will assume you are no longer interested.\""},
       {q:"Which is NOT needed for the interview?", opts:["A quiet place","A school certificate","A passport photo"], ans:2, why:"The email lists a quiet place, a phone or computer with internet, and a school certificate. A photo is not mentioned."},
       {q:"The interview will take place at the scholarship office. (True / False / Not Given)", opts:["True","False","Not Given"], ans:1, why:"False: it is \"an online interview\"."},
       {q:"Complete with a date from the email: The interview is on ___.", gap:["14 March","March 14","14th March"], why:"\"An online interview on 14 March.\""}]}
 ],
 C:[
  {id:"rC1", title:"Learning without classrooms", text:"Online courses are often presented as the great equaliser: anyone with a phone can, in theory, study at a world-class university. Yet completion rates tell a more sobering story. Fewer than one in ten learners who enrol in a free online course actually finish it. The reasons are rarely intellectual. Learners drop out because of unreliable connections, competing responsibilities and, above all, isolation. Programmes that pair online content with weekly face-to-face study groups report completion rates several times higher. The lesson is not that technology fails, but that learning remains a social activity.",
   qs:[{q:"What is the writer's main argument?", opts:["Online courses are useless","Technology works best when combined with human support","Universities should stop offering online courses"], ans:1, why:"The last sentence sums it up: technology does not fail, but learning needs a social side."},
       {q:"\"A more sobering story\" suggests the facts are…", opts:["more serious and disappointing","more exciting","easier to understand"], ans:0, why:"\"Sobering\" means making you more serious; it contrasts with the hopeful idea of \"the great equaliser\"."},
       {q:"According to the text, the biggest reason learners drop out is…", opts:["the difficulty of the content","isolation","the cost of phones"], ans:1, why:"\"…and, above all, isolation.\" \"Above all\" marks the most important reason."},
       {q:"What is the writer's attitude to technology?", opts:["Hostile","Balanced","Uninterested"], ans:1, why:"The writer shows its limits but says \"technology does not fail\": a balanced view."},
       {q:"Most learners leave online courses because the content is too difficult. (True / False / Not Given)", opts:["True","False","Not Given"], ans:1, why:"False: \"The reasons are rarely intellectual.\""},
       {q:"Online courses are more expensive than university classes. (True / False / Not Given)", opts:["True","False","Not Given"], ans:2, why:"Not Given: cost is never compared."},
       {q:"Complete with ONE word: Learning remains a ___ activity.", gap:["social"], why:"\"Learning remains a social activity.\""},
       {q:"Which is the best title for the text?", opts:["Why online learners need each other","The history of universities","How to buy a cheap phone"], ans:0, why:"The text argues that online learning works when learners have social support."}]},
  {id:"rC2", title:"The informal economy", text:"A. In many developing regions, the majority of workers earn their living outside formal employment. Street vendors, tailors, mechanics and market traders operate without contracts, pensions or official registration. Economists call this the informal economy, and estimates suggest it provides more than sixty percent of jobs in sub-Saharan Africa.\nB. For a long time, governments regarded informal work as a problem to be eliminated. Informal businesses paid no taxes and were often seen as obstacles to modern development. Policies therefore focused on moving workers into factories and offices.\nC. More recent research, however, has challenged this view. Studies show that informal enterprises are frequently efficient and innovative, adapting quickly to changing demand. A tailor in a refugee settlement, for example, may switch from school uniforms to wedding clothes within weeks as seasons change.\nD. The real weakness of informal work lies elsewhere: workers have little protection against illness, accidents or sudden loss of income. Consequently, a growing number of experts recommend extending basic social protection, such as health insurance, to informal workers, rather than trying to make their businesses disappear.",
   qs:[{q:"Choose the best heading for paragraph B.", opts:["A changing attitude","An old policy of removal","Flexibility as a strength","A definition and its scale"], ans:1, why:"B describes how governments wanted to eliminate informal work."},
       {q:"Choose the best heading for paragraph C.", opts:["Flexibility as a strength","The cost of taxes","A definition and its scale","Why factories failed"], ans:0, why:"C: informal businesses are 'efficient and innovative, adapting quickly'."},
       {q:"Choose the best heading for paragraph D.", opts:["Protecting workers, not closing businesses","How to register a business","Wedding clothes","Factory jobs for everyone"], ans:0, why:"D recommends 'extending basic social protection… rather than trying to make their businesses disappear'."},
       {q:"Informal workers usually have pensions. (True / False / Not Given)", opts:["True","False","Not Given"], ans:1, why:"False: they work 'without contracts, pensions or official registration'."},
       {q:"Most informal businesses in Africa are run by women. (True / False / Not Given)", opts:["True","False","Not Given"], ans:2, why:"Not Given: the text does not mention who runs them."},
       {q:"Recent research sees informal businesses as often efficient. (True / False / Not Given)", opts:["True","False","Not Given"], ans:0, why:"True: 'informal enterprises are frequently efficient and innovative'."},
       {q:"Complete with NO MORE THAN TWO WORDS: Informal work provides more than ___ of jobs in sub-Saharan Africa.", gap:["sixty percent","60%","60 percent","sixty per cent"], why:"'More than sixty percent of jobs in sub-Saharan Africa.'"},
       {q:"Complete with ONE word: Experts suggest giving informal workers health ___.", gap:["insurance"], why:"'Basic social protection, such as health insurance.'"}]},
  {id:"rC3", title:"Sleep and memory (interactive reading)", text:"For decades, sleep was considered a passive state, a time when the brain simply switched off. Neuroscience has overturned this assumption. During deep sleep, the brain replays the day's experiences, strengthening some connections and weakening others. [GAP] Students who sleep after learning new vocabulary remember significantly more of it the next day than those who stay awake for the same period. Crucially, the benefit is not only about quantity: a short nap containing deep sleep can be more useful than a long night of broken rest. These findings have practical implications for learners, who often sacrifice sleep before examinations in the belief that extra hours of study will compensate.",
   qs:[{q:"Choose the sentence that best fills [GAP].", opts:["This process appears to be essential for turning short-term memories into long-term ones.","Many people dream about flying.","Sleep is more common in winter."], ans:0, why:"The next sentence gives evidence about memory, so the gap must introduce memory consolidation."},
       {q:"In the passage, 'overturned' is closest in meaning to…", opts:["confirmed","proved wrong","repeated"], ans:1, why:"Neuroscience showed the old idea (sleep is passive) was wrong."},
       {q:"What is the main idea?", opts:["Sleep actively helps us remember","Naps are bad for students","The brain switches off at night"], ans:0, why:"Every point supports sleep's active role in memory."},
       {q:"According to the passage, what matters more than the number of hours?", opts:["The time you go to bed","Whether the sleep is deep","Studying before sleeping"], ans:1, why:"'The benefit is not only about quantity… a short nap containing deep sleep can be more useful.'"},
       {q:"What does the writer imply about studying all night before an exam?", opts:["It is the best strategy","It may be counter-productive","It has no effect"], ans:1, why:"Learners 'sacrifice sleep… in the belief that extra hours will compensate': the writer suggests this belief is mistaken."},
       {q:"Choose the best title.", opts:["The busy sleeping brain","How to stay awake","Dreams of the future"], ans:0, why:"The text shows the brain is active during sleep."}]}
 ]
},
listen:{
 A:[
  {id:"lA1", title:"At the health centre", who:"f", audio:"Good morning. The health centre is open from eight in the morning to five in the afternoon, Monday to Saturday. Children's vaccinations are on Tuesday. Please bring your card. If it is an emergency, come at any time.",
   qs:[{q:"What time does the health centre open?", opts:["At 7 am","At 8 am","At 5 pm"], ans:1, why:"\"Open from eight in the morning.\""},
       {q:"When are children's vaccinations?", opts:["On Monday","On Tuesday","On Saturday"], ans:1, why:"\"Children's vaccinations are on Tuesday.\""},
       {q:"What should you bring?", opts:["Your card","Money","Food"], ans:0, why:"\"Please bring your card.\""}],
   dict:"Please bring your card."},
  {id:"lA2", title:"A new friend", who:"m", audio:"Hi, I'm Eric. I'm sixteen years old and I live with my aunt and two cousins. I love football and I play every evening after school. My favourite subject is maths. On Sundays I sing in the church choir.",
   qs:[{q:"How old is Eric?", opts:["Six","Sixteen","Sixty"], ans:1, why:"\"I'm sixteen years old.\" Listen for -teen (16) and -ty (60)."},
       {q:"Who does Eric live with?", opts:["His parents","His aunt and cousins","His brother"], ans:1, why:"\"I live with my aunt and two cousins.\""},
       {q:"What does Eric do on Sundays?", opts:["Plays football","Sings in a choir","Studies maths"], ans:1, why:"\"On Sundays I sing in the church choir.\""}],
   dict:"I play every evening after school."}
 ],
 B:[
  {id:"lB1", title:"Job advert on the radio", who:"f", audio:"Green Hills Hotel is looking for two young people to train as receptionists. You need basic English, good manners and the ability to use a phone and a simple computer. No experience is needed because training takes three months and is paid. Interested? Send a short letter and your CV to the hotel office before the end of the month. Interviews will be held in the first week of next month.",
   qs:[{q:"What job is the hotel offering?", opts:["Cook","Receptionist trainee","Cleaner"], ans:1, why:"\"Two young people to train as receptionists.\""},
       {q:"Do you need experience?", opts:["Yes, three months","No, there is training","Yes, at another hotel"], ans:1, why:"\"No experience is needed because training takes three months.\""},
       {q:"Is the training paid?", opts:["Yes","No","It is not said"], ans:0, why:"\"Training takes three months and is paid.\""},
       {q:"When are the interviews?", opts:["End of this month","First week of next month","In three months"], ans:1, why:"\"Interviews will be held in the first week of next month.\""}],
   dict:"No experience is needed because training is paid."},
  {id:"lB2", title:"Two friends plan a project", who:"m", audio:"I think we should start a reading club for the younger children. We could meet twice a week at the library. The problem is that we don't have many books for small children. Maybe we can ask the school to lend us some, or we could write simple stories ourselves. What do you think? I'm free on Wednesday afternoons and Saturday mornings.",
   qs:[{q:"What does the speaker want to start?", opts:["A football team","A reading club for children","A library"], ans:1, why:"\"We should start a reading club for the younger children.\""},
       {q:"What problem does he mention?", opts:["No time","Not enough children's books","The library is closed"], ans:1, why:"\"We don't have many books for small children.\""},
       {q:"Which is one of his solutions?", opts:["Buy books online","Write simple stories themselves","Close the club"], ans:1, why:"\"…or we could write simple stories ourselves.\""}],
   dict:"Maybe we can ask the school to lend us some books."}
 ],
 C:[
  {id:"lC1", title:"A short talk on climate", who:"f", audio:"When people discuss climate change, they often imagine melting ice far away. In East Africa, however, the effects are already visible: rainy seasons that arrive late, then suddenly flood the fields. Farmers who once planted by tradition now need weather information. Interestingly, some of the most effective responses are not high-tech at all. Planting trees on hillsides, for instance, reduces landslides and keeps water in the soil. The challenge is less about inventing solutions than about sharing the ones that already work.",
   qs:[{q:"What is the speaker's main point?", opts:["Climate change only affects cold regions","Simple, proven solutions need to be shared more widely","Farmers should stop following tradition"], ans:1, why:"The final sentence: the challenge is sharing solutions that already work."},
       {q:"What example of a low-tech response is given?", opts:["Weather apps","Planting trees on hillsides","Building dams"], ans:1, why:"\"Planting trees on hillsides, for instance, reduces landslides.\""},
       {q:"\"Interestingly\" introduces…", opts:["a surprising point","a summary","a disagreement with the audience"], ans:0, why:"\"Interestingly\" signals something unexpected: good solutions can be simple."}],
   dict:"The challenge is less about inventing solutions than about sharing them."}
 ]
},
write:{
 A:[
  {id:"wA1", title:"About me", prompt:"Write about yourself for a new pen friend.", pts:[["your name and age", /\b(my name|i am|i'm)\b/i], ["where you live", /\b(live|from)\b/i], ["what you like", /\b(like|love|enjoy)\b/i], ["your family", /\b(family|mother|father|brother|sister|aunt|uncle|parents)\b/i]], min:30, max:60,
   model:"Hello! My name is Grace and I am 17 years old. I live in Nyabiheke with my mother and two brothers. I like singing and reading stories. My favourite food is beans with rice. What about you?"},
  {id:"wA2", title:"Thank-you note", prompt:"Your neighbour helped you carry water when you were sick. Write a short thank-you note.", pts:[["say thank you", /\b(thank|grateful)\b/i], ["say what they did", /\b(help|helped|carry|carried|water)\b/i], ["say how you feel now", /\b(feel|better|fine|well)\b/i]], min:25, max:50,
   model:"Dear Mama Ange,\nThank you so much for carrying water for me when I was sick. You are very kind. I feel much better now. Please come for tea on Sunday!\nWith love,\nDiane"}
 ],
 B:[
  {id:"wB1", title:"Complaint to the water committee", prompt:"The water point near your home has been broken for a week. Write an email to the water committee.", pts:[["explain the problem", /\b(broken|not working|doesn'?t work|no water|problem)\b/i], ["say how long", /\b(week|days|since)\b/i], ["explain the effect on people", /\b(walk|far|children|families|difficult|hard|sick)\b/i], ["ask for action", /\b(please|could you|repair|fix|send)\b/i]], min:70, max:120,
   model:"Dear Water Committee,\nI am writing about the water point near Block C, which has been broken since last Monday. Since then, families have had to walk more than thirty minutes to fetch water, and many children are missing school to help them.\nCould you please send someone to repair it as soon as possible? I would be happy to show the technician where the problem is.\nYours faithfully,\nJean Paul"},
  {id:"wB3", title:"Describe a chart", prompt:"The chart shows how 500 young people in the camp travel to school. Summarise the main features and make comparisons where relevant.",
   chart:{title:"How young people travel to school (%)", unit:"%", bars:[["Walk",58],["Bicycle",22],["Bus",12],["Motorbike",8]]},
   pts:[["an overview (the main trend)", /\b(overall|in general|the majority|most (young people|students|of them)|clearly)\b/i], ["the biggest group (walking)", /\bwalk/i],
        ["a comparison", /\b(than|compared|whereas|while|by contrast|in comparison)\b/i], ["correct numbers", /\b(58|22|12|8)\s?(%|percent|per cent)/i], ["the smallest group", /\bmotorbike|\bmotorcycle/i]], min:80, max:150,
   model:"The bar chart shows how 500 young people in the camp travel to school.\nOverall, walking is by far the most common way, while motorised transport is used by only a small minority.\nMore than half of the students (58%) walk to school. Cycling is the second most popular option at 22%, which is still less than half the figure for walking. By contrast, only 12% take the bus, and the smallest group, 8%, travel by motorbike.\nIn short, most young people depend on their feet or a bicycle to reach school."},
  {id:"wB2", title:"For or against?", prompt:"Some people say young people should learn a trade, like tailoring or mechanics, instead of going to university. Give your opinion.", pts:[["give your opinion", /\b(i think|i believe|in my opinion|i agree|i disagree)\b/i], ["give a reason", /\b(because|since|as)\b/i], ["give an example", /\b(for example|for instance|such as|my)\b/i], ["write a conclusion", /\b(in conclusion|to sum up|overall|so|therefore)\b/i]], min:90, max:150,
   model:"In my opinion, both choices can lead to a good life, so young people should choose what fits them. A trade is practical because you can start earning quickly. For example, my cousin learned tailoring in one year and now has her own small shop. However, university opens doors to jobs like nursing or engineering that a trade cannot. In conclusion, the best choice depends on a person's interests and situation."}
 ],
 C:[
  {id:"wC2", title:"Describe a trend", prompt:"The chart shows the average number of hours of electricity per day in a refugee settlement from 2020 to 2025. Summarise the main features and make comparisons where relevant.",
   chart:{title:"Hours of electricity per day", unit:" h", bars:[["2020",2],["2021",3],["2022",5],["2023",6],["2024",8],["2025",10]]},
   pts:[["an overview of the trend", /\b(overall|in general|steadily|steady|upward|clearly)\b[\s\S]*\b(increas|rose|risen|grew|grown|went up)|\b(increas|rose|grew|went up)\w*\b[\s\S]*\b(overall|steadily|every year|each year)\b/i],
        ["the start and end figures", /\b2\b[\s\S]*\b10\b/], ["the biggest change (2021–2022)", /\b(2021|2022)\b[\s\S]{0,80}\b(sharp|biggest|largest|most|jump|rapid|significant)|\b(sharp|biggest|largest|jump|rapid)\w*\b[\s\S]{0,80}\b(2021|2022)\b/i],
        ["a comparison", /\b(five times|fivefold|times (more|as)|double|doubled|compared|than)\b/i], ["years written correctly", /\b20(20|25)\b/]], min:120, max:200,
   model:"The bar chart illustrates how many hours of electricity a refugee settlement received per day between 2020 and 2025.\nOverall, the supply increased steadily every year, and by the end of the period it was five times higher than at the start.\nIn 2020, residents had only two hours of power a day. This rose slightly to three hours in 2021, before the sharpest increase of the period, to five hours in 2022. Growth then continued at a more moderate pace, reaching six hours in 2023 and eight in 2024.\nBy 2025, the settlement had ten hours of electricity a day, which is double the figure for 2022."},
  {id:"wC3", title:"Two-part writing", prompt:"Some people believe young refugees should learn a trade instead of going to university. What is your opinion? Explain why.",
   pts:[["a clear opinion", /\b(i (strongly |firmly )?(think|believe|agree|disagree)|in my (view|opinion)|i would argue)\b/i], ["reasons", /\b(because|since|as a result|therefore|this means)\b/i], ["an example", /\b(for example|for instance|such as)\b/i], ["the other side", /\b(however|on the other hand|although|admittedly|while)\b/i]], min:90, max:180,
   part2:{prompt:"Follow-up question: What could organisations do to help young people who want to go to university but cannot afford it?", min:40, mins:3,
     pts:[["at least one practical idea", /\b(scholarship|loan|grant|online|course|mentor|fund|fee|laptop|internet|partnership)\w*/i], ["why it would help", /\b(because|so that|this would|this could|which would|in order to)\b/i]]},
   model:"In my view, young refugees should not have to choose, but if they must, the decision should depend on their goals. A trade such as tailoring or phone repair offers income quickly, which matters for families with little support. However, university opens doors to professions like medicine or law that a trade cannot. For example, a friend of mine who studied nursing now works for an international NGO and supports her whole family.\n\n(Follow-up) Organisations could offer scholarships that also cover transport and accommodation, because fees are not the only barrier. They could also partner with universities to provide online degrees, so that students can study without leaving their families."},
  {id:"wC1", title:"Essay: technology and community", prompt:"\"Mobile phones bring people together more than they separate them.\" To what extent do you agree? Write a short essay.", pts:[["take a clear position", /\b(i (largely |partly |strongly )?(agree|disagree)|this essay (argues|will argue)|i would argue)\b/i], ["support with a reason", /\b(because|since|as a result|this means|due to)\b/i], ["give a specific example", /\b(for example|for instance|such as|in my)\b/i], ["consider the other side", /\b(however|on the other hand|although|nevertheless|admittedly)\b/i], ["conclude", /\b(in conclusion|to conclude|overall|on balance)\b/i]], min:150, max:260,
   model:"I largely agree that mobile phones connect more than they divide, although the way they are used matters. For families separated by distance, a phone is a lifeline: in many camps, relatives in different countries share news every week, which was impossible a generation ago. Phones also build communities around learning; study groups on messaging apps let students help each other late at night. Admittedly, phones can isolate people who sit together in silence, each lost in a screen. Nevertheless, this is a habit rather than a feature of the technology, and it can be changed through simple rules, such as phone-free meals. On balance, phones are tools whose social value depends on the choices we make."}
 ]
},
speak:{
 A:[
  {id:"sA1", kind:"read", title:"Read aloud", text:"My name is Grace. I live in Rwanda. Every morning I walk to school with my friends. My favourite subject is English."},
  {id:"sA3", kind:"inter", title:"Questions about you", iqModel:["I live in Nyabiheke camp with my mother and my two younger sisters. Our house is near the school, so I can walk there in five minutes.", "In my free time I usually play football with my friends, because it keeps me fit. In the evening I also read English stories on my phone.", "My best friend is Eric. We have known each other since primary school. He is kind and funny, and he always helps me when I have a problem.", "Last weekend I helped my mother at the market on Saturday. On Sunday I went to church, and in the afternoon I watched a football match with my cousins."], who:"f", sec:30, prompt:"Answer each question. You will hear it once.",
   iq:["Where do you live, and who do you live with?", "What do you usually do in your free time?", "Tell me about your best friend.", "What did you do last weekend?"], pts:[]},
  {id:"sA2", kind:"talk", title:"Your day", prompt:"Describe your typical day. What do you do in the morning, afternoon and evening?", pts:[["morning", /\bmorning\b/i], ["afternoon", /\bafternoon\b/i], ["evening", /\b(evening|night)\b/i]],
   model:"In the morning I wake up at six, wash and help my mother. Then I go to school. In the afternoon I study and play football with my friends. In the evening I eat with my family and read before I sleep."}
 ],
 B:[
  {id:"sB3", kind:"inter", title:"Quick questions", iqIdeas:[null, ["we can explain difficult things to each other", "working alone helps me concentrate before exams"], ["many young people have no work, and they could start small businesses together", "rubbish is everywhere, and young people could organise clean-ups"], null], iqModel:["Recently I learned how to repair phones. I watched videos online and practised with an old phone, and then a friend who works in a shop gave me some advice.", "I prefer studying in a group, because we can explain difficult things to each other. For example, my friends help me with maths and I help them with English. However, I study alone before exams.", "One problem in my community is that many young people have no work. Young people could help by starting small businesses together, for example a phone-repair or tailoring group, and by teaching each other skills.", "Last month I helped an old neighbour carry water every day when she was sick. I felt proud and happy, because she thanked me and said I was like a grandson to her."], who:"m", sec:35, prompt:"Answer each question. You will hear it once.",
   iq:["Tell me about a skill you learned recently. How did you learn it?", "Do you prefer studying alone or in a group? Why?", "What is one problem in your community, and how could young people help?", "Describe a time when you helped someone. How did you feel?"], pts:[]},
  {id:"sB1", kind:"talk", title:"A person you admire", prompt:"Talk about a person you admire. Who are they, what have they done, and why do you admire them?", pts:[["who they are", /\b(he|she|my|is a)\b/i], ["what they did", /\b(did|helped|started|built|taught|worked|made)\b/i], ["why you admire them", /\b(because|admire|respect|inspire)\b/i]],
   model:"I really admire my aunt. She lost her husband when she was young, but she started a small tailoring business and paid for all her children's school fees. I admire her because she never gave up, and she always finds time to help neighbours too."},
  {id:"sB2", kind:"read", title:"Read aloud", text:"Although the road was muddy after the rain, the students arrived on time. Their teacher thanked them and said that hard work always brings good results."}
 ],
 C:[
  {id:"sC2", kind:"inter", title:"Discussion questions", iqIdeas:[["many families need their children to work and earn money", "school fees, uniforms and books cost too much", "some secondary schools are very far away"], ["education helps the whole country, so the government should pay most of it", "families can add a small amount, which makes students take it seriously"], ["students will be able to learn online at any time", "apps and artificial intelligence will give each learner their own lessons"], ["education gives people better jobs and helps them understand health", "people cannot learn if they are sick, so both are needed"]], iqModel:["I think the main reason is money. Many families need their children to work, so young people leave school early. Another reason is that some schools are far away. For instance, in my camp, secondary students walk more than an hour.", "In my view, it should be shared. Governments should pay most of the fees, because education benefits the whole country. However, families can contribute something small, which makes students take their studies seriously.", "I believe technology will make learning much more flexible. Students will learn online at any time, and artificial intelligence will give each person their own lessons. On the other hand, teachers will still be needed to motivate students.", "It's a difficult choice, but I would say good schools, because education has long-term effects: educated people get better jobs and also understand health better. That said, a community cannot learn if people are sick, so in practice both are essential."], who:"f", sec:45, prompt:"Answer each question fully: give reasons and examples. You will hear it once.",
   iq:["Why do you think some young people find it hard to continue their education?", "Should governments or families be responsible for paying for university? Why?", "How might technology change the way people learn over the next twenty years?", "Is it more important for a community to have good schools or good hospitals? Justify your view."], pts:[]},
  {id:"sC1", kind:"talk", title:"Discuss", prompt:"Some say success depends mainly on talent; others say it depends on hard work and opportunity. Discuss both views and give your own opinion.", pts:[["talent view", /\b(talent|gift|born)\b/i], ["work or opportunity view", /\b(hard work|effort|opportunit|practice|chance)\b/i], ["your own opinion", /\b(i (think|believe|would argue)|in my view|personally)\b/i], ["an example", /\b(for example|for instance|such as)\b/i]],
   model:"Some people argue that talent decides success, since a few people seem to learn music or maths almost effortlessly. However, I believe effort and opportunity matter far more. For example, many brilliant young people in refugee camps never reach university, not for lack of talent but because of missing schools and money. Talent is common; opportunity is rare. So personally, I'd say success is mostly about hard work meeting the right chance."}
 ]
}};
const BAND_RANGE = {A:[0,33], B:[34,67], C:[68,100]};
const bandOf = lv => lv[0] === "A" ? "A" : lv[0] === "B" ? "B" : "C";
const TIPS = {
 read:{A:[["Read the questions first, then find the key words in the text.","Banza usome ibibazo, hanyuma ushake amagambo y'ingenzi mu nyandiko."],["Read short notices and messages every day: signs, posters, SMS.","Soma amatangazo n'ubutumwa bigufi buri munsi."]],
       B:[["Look for linking words like however, so, because: they show the writer's logic.","Shakisha amagambo ahuza nka however, so, because: yerekana uko umwanditsi atekereza."],["Guess new words from the sentence around them before using a dictionary.","Kekeranya amagambo mashya ukoresheje interuro ziyakikije mbere yo gukoresha inkoranyamagambo."]],
       C:[["Ask: what is the writer's purpose and attitude? Look at word choice.","Ibaze: umwanditsi agamije iki kandi abona ate? Reba amagambo yakoresheje."],["Read longer opinion articles and summarise each in one sentence.","Soma inyandiko ndende z'ibitekerezo, uzivuge mu nteruro imwe."]]},
 listen:{A:[["Listen for numbers, days and names; write them down quickly.","Tegera amatwi imibare, iminsi n'amazina; ubyandike vuba."],["Listen to the same short recording three times: gist, details, check.","Umva amajwi amwe magufi inshuro eshatu: icyo avuga, ibisobanuro, kugenzura."]],
         B:[["Notice signpost words: however, because, the problem is. The answer is often right after them.","Menya amagambo ayobora: however, because, the problem is. Igisubizo kenshi kiza nyuma yayo."],["Try exam style: play once only, like in international exams.","Gerageza nk'ikizamini: umva inshuro imwe gusa, nko mu bizamini mpuzamahanga."]],
         C:[["Listen for the speaker's main point and attitude, not every word.","Tegera icyo uvuga ashaka kuvuga n'uko abibona, si buri jambo."],["Listen to English podcasts or the news at normal speed for 10 minutes a day.","Umva podcast cyangwa amakuru mu Cyongereza ku muvuduko usanzwe iminota 10 ku munsi."]]},
 write:{A:[["Use short, complete sentences: subject + verb + rest.","Koresha interuro ngufi zuzuye: uwakoze + inshinga + ibindi."],["Start sentences with a capital letter and end with a full stop.","Tangiza interuro inyuguti nkuru kandi uzirangize akadomo."]],
        B:[["Plan first: one paragraph per point, then check each point is covered.","Banza utegure: igika kimwe kuri buri ngingo, hanyuma urebe ko buri ngingo yavuzwe."],["Join ideas with because, although, which, so that.","Huza ibitekerezo ukoresheje because, although, which, so that."]],
        C:[["Show both sides, then give a clear position in your conclusion.","Erekana impande zombi, hanyuma utange igitekerezo gisobanutse mu musozo."],["Use precise words and vary sentence length.","Koresha amagambo asobanutse kandi uhindure uburebure bw'interuro."]]},
 speak:{A:[["Speak slowly and finish every word clearly.","Vuga buhoro kandi urangize neza buri jambo."],["Practise the same answer three times; it gets easier each time.","Itoze igisubizo kimwe inshuro eshatu; kigenda cyoroha."]],
        B:[["Give a reason and an example for each idea.","Tanga impamvu n'urugero kuri buri gitekerezo."],["Use fillers like \"Well…\" or \"Let me think…\" instead of long silences.","Koresha \"Well…\" cyangwa \"Let me think…\" aho guceceka igihe kirekire."]],
        C:[["Organise your answer: introduce, compare, conclude.","Tunganya igisubizo: tangira, gereranya, soza."],["Record yourself and listen: check stress and intonation.","Iyandike amajwi wiyumve: reba aho ushyira ingufu n'injyana."]]}
};

// ---------------- state ----------------
let PRX = null, prxRec = null;
function prxBand(skill){ return (S.prxBand && S.prxBand[skill]) || bandOf(S.results ? levelOf(scores()[skill]) : "A1"); }
function prxPick(skill, band){
  const sets = PRACTICE[skill][band], done = ((S.prxDone || {})[skill] || []);
  return sets.find(x => !done.includes(x.id)) || sets[Math.floor(Math.random() * sets.length)];
}
let LX_NEXT_C = null;   // a fresh conversation written by the Hub AI, ready for next time
function prxStart(skill, band){
  if (skill === "listen") return llStart(band);
  let set = skill === "listen" ? (band === "C" && LX_NEXT_C ? LX_NEXT_C : LX.buildSet(band)) : prxPick(skill, band);
  if (skill === "listen" && band === "C" && set === LX_NEXT_C){ LX_NEXT_C = null; set = {id:set.id, title:set.title, kind:"dialogue", lines:set.lines, qs:set.qs, dict:set.dict}; }
  if (skill === "listen" && band === "C" && HUB.ai) LX.hubDialogue().then(d => { if (d) LX_NEXT_C = d; });
  integReset();
  PRX = {skill, band, set, i:0, sel:null, fb:null, answers:[], text:"", plays:0, finals:[], interim:"", conf:[], rec:false, startAt:0, showT:false, typed:skill === "speak" && speechBlocked(),
    mins:PRX_MIN[skill][band], end:PRX_MIN[skill][band] ? Date.now() + PRX_MIN[skill][band] * 60000 : 0, late:0, stage:set.kind === "dialogue" ? "intro" : "qs"};
  if (skill === "listen" && set.kind === "clips") prxQClock();
  startClock();
  go("prx"); window.scrollTo(0, 0);
  if (skill === "speak" && set.prompt) askAloudSoon(set.prompt, set.pts);
  if (skill === "speak" && set.kind !== "inter"){   // get ready, then recording starts and ends by itself
    PRX.sstage = "prep"; PRX.prep = set.kind === "read" ? 15 : {A:15, B:20, C:30}[band]; PRX.ansSec = set.kind === "read" ? 60 : PRX.mins * 60;
    PRX.end = Date.now() + PRX.prep * 1000; PRX.mins = 0; startClock(); render();
  }
}
function prxQClock(sec){ PRX.end = Date.now() + (sec || LQ_SEC[PRX.band]) * 1000; PRX.warned = true; startClock(); }
const prxMaxPlays = () => S.examOnce ? 1 : 2;
function prxPlay(rate){
  if (PRX.fb) { const q = PRX.set.qs[PRX.i]; const keep = C; C = {partner:q.who || "f"}; speak(q.audio, rate); C = keep; return; }   // after answering: listen again freely
  if (PRX.plays >= prxMaxPlays()){ toast(t(S.examOnce ? "oncePlayed" : "twoPlays")); return; }
  PRX.plays++; const q = PRX.set.qs[PRX.i]; const keep = C; C = {partner:q.who || "f"};
  speak(q.audio, rate); C = keep; render();
}
// Advanced: the conversation plays once; the questions appear when it ends
function prxDlgPlay(){
  if (PRX.stage !== "intro") return;
  PRX.stage = "playing"; PRX.end = 0; render();
  playLines(PRX.set.lines, (who, i) => {
    PRX.speaking = who; PRX.lineN = i + 1;
    document.querySelectorAll(".spk").forEach(el => el.classList.toggle("on", el.dataset.who === who));
    const n = document.getElementById("dlgn"); if (n) n.textContent = t("lineOf", {a:i + 1, b:PRX.set.lines.length});
  }, ok => {
    if (!PRX || PRX.stage !== "playing") return;
    PRX.speaking = null; PRX.noAudio = !ok; PRX.stage = "qs"; prxQClock(); render(); window.scrollTo(0, 0);
  });
}
function prxAutoCheck(){
  // the time for this question is over: whatever is chosen is checked, nothing chosen = wrong
  const q = PRX.set.qs[PRX.i]; PRX.answers[PRX.i] = PRX.sel; PRX.fb = PRX.sel === q.ans ? "good" : "no"; PRX.late++; PRX.end = 0; toast(t("timeUpQ")); render();
}
function prxListen(){
  if (speechBlocked()){ PRX.typed = true; render(); return; }
  try {
    const r = newRec(); prxRec = r; r.continuous = true; r.interimResults = true;
    r.onresult = e => { let im = ""; for (let i = e.resultIndex; i < e.results.length; i++){ const a = e.results[i][0];
      if (e.results[i].isFinal){ if (a.transcript.trim()){ PRX.finals.push(a.transcript.trim()); if (a.confidence > 0) PRX.conf.push(a.confidence); } } else im += a.transcript; }
      PRX.interim = im; const el = document.getElementById("prxlive"); if (el) el.textContent = (PRX.finals.join(" ") + " " + im).trim(); };
    r.onerror = e => { if (e && (/not-allowed|service-not-allowed/.test(e.error) || netErr(e))){ PRX.typed = true; PRX.rec = false; prxRec = null; render(); } };
    r.onend = () => { if (PRX && PRX.rec && prxRec === r) setTimeout(() => { if (PRX && PRX.rec && prxRec === r) prxListen(); }, 200); };
    r.start(); PRX.rec = true; PRX.startAt = PRX.startAt || Date.now(); render();
  } catch(e){ PRX.typed = true; render(); }
}
// Interactive speaking: each question is heard once (no text), then a short time to answer
function prxInterAsk(){
  const set = PRX.set; PRX.stage = "asking"; PRX.finals = []; PRX.interim = ""; PRX.text = ""; PRX.end = 0; render();
  playLines([[set.who, set.iq[PRX.iqI]]], () => {}, () => {
    if (!PRX || PRX.stage !== "asking") return;
    PRX.stage = "answer"; PRX.end = Date.now() + set.sec * 1000; PRX.mins = 0; startClock();
    if (!PRX.typed){ PRX.startAt = PRX.startAt || Date.now(); prxListen(); }
    render();
  });
}
function prxInterNext(){
  const el = document.getElementById("prxtext"); if (el) PRX.text = el.value;
  prxStopRec(); PRX.end = 0;
  const said = PRX.typed ? PRX.text : (PRX.finals.join(". ") + (PRX.interim ? ". " + PRX.interim : ""));
  PRX.ians[PRX.iqI] = said.trim();
  PRX.iqI++; PRX.stage = "between";
  if (PRX.iqI >= PRX.set.iq.length) return prxFinish();
  setTimeout(prxInterAsk, 400);
}
function prxStopRec(){ if (PRX) PRX.rec = false; const r = prxRec; prxRec = null; try { r && r.stop(); } catch(e){} }
function overlap(said, target){   // share of target words said in order (simple alignment)
  const a = wordsOf(said), b = wordsOf(target); let j = 0, hit = 0; const missed = [];
  for (const w of b){ const k = a.indexOf(w, j); if (k >= 0){ hit++; j = k + 1; } else missed.push(w); }
  return {p:b.length ? Math.round(hit / b.length * 100) : 0, missed};
}
// Turn the share of correct answers into the 0-100 level scale. Like real exams, a set only shows its own
// level when about 80% is right; lower results show the levels below it (56% on an advanced set is B1, not C1).
const BAND_LADDER = {
  C:[[0.8, 68, 100], [0.6, 51, 67], [0.4, 34, 50], [0.2, 17, 33], [0, 0, 16]],
  B:[[0.8, 51, 67], [0.6, 34, 50], [0.4, 17, 33], [0, 0, 16]],
  A:[[0.8, 17, 33], [0, 0, 16]]
};
function toBand(band, ratio){
  const r = Math.max(0, Math.min(1, ratio)), steps = BAND_LADDER[band] || BAND_LADDER.B;
  for (let i = 0; i < steps.length; i++){
    const [from, lo, hi] = steps[i], to = i ? steps[i - 1][0] : 1;
    if (r >= from) return Math.round(lo + (hi - lo) * (to > from ? (r - from) / (to - from) : 1));
  }
  return 0;
}
// Honest marks for writing and speaking: every mistake counts, and a task can't show a level above what it tests.
function honestPct(pct, texts, typed, mode, cap){
  const units = Math.max(1, texts.length);
  const errs = texts.reduce((a, x) => a + findMistakes(x, typed).filter(m => m.key !== "capitals").length, 0);
  // speaking is judged a little more gently than writing (small slips are normal when talking)
  const acc = mode === "write" ? Math.max(0.15, 1 - 1.2 * errs / units) : Math.max(0.35, 1 - 0.5 * errs / units);
  const f = mode === "write" ? 0.3 + 0.7 * acc : 0.45 + 0.55 * acc;
  return Math.round(Math.min(cap == null ? 100 : cap, pct * f));
}
const capAbove = lv => BANDS[Math.min(BANDS.length - 1, Math.max(0, LEVELS.indexOf(lv)) + 1)][2];   // one level above the task's level
const prxRight = (q, a) => q.gap ? !!(a && a.ok) : a === q.ans;
function chartSVG(ch){
  const W = 340, H = 200, max = Math.max(...ch.bars.map(b => b[1])) * 1.15, bw = (W - 40) / ch.bars.length;
  const bars = ch.bars.map((b, i) => { const h = (H - 50) * b[1] / max, x = 34 + i * bw + bw * 0.18, y = H - 28 - h;
    return `<rect x="${x}" y="${y}" width="${bw * 0.64}" height="${h}" rx="4" fill="#0F766E"/><text x="${x + bw * 0.32}" y="${y - 5}" text-anchor="middle" font-size="12" fill="#1F2937">${b[1]}${ch.unit.trim() === "%" ? "%" : ""}</text>
      <text x="${x + bw * 0.32}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#4B5563">${esc(b[0])}</text>`; }).join("");
  return `<figure class="chartfig" role="img" aria-label="${esc(ch.title + ": " + ch.bars.map(b => b[0] + " " + b[1] + ch.unit).join(", "))}"><figcaption class="small"><b>${esc(ch.title)}</b></figcaption>
    <svg viewBox="0 0 ${W} ${H}" width="100%"><line x1="30" y1="${H - 28}" x2="${W - 4}" y2="${H - 28}" stroke="#9CA3AF"/>${bars}</svg></figure>`;
}
function prxFinish(){
  if (PRX.end && PRX.mins){ PRX.used = Date.now() - (PRX.end - PRX.mins * 60000); }
  else if (PRX.timeUp && PRX.mins) PRX.used = PRX.mins * 60000;
  PRX.end = 0;
  const sk = PRX.skill, set = PRX.set, band = PRX.band; let pct, extra = {};
  if (sk === "read" || sk === "listen"){
    const right = PRX.answers.filter((a, i) => prxRight(set.qs[i], a)).length;
    let ratio = right / set.qs.length;
    if (sk === "listen" && set.dict){ const o = overlap(PRX.dictText || "", set.dict); extra.dict = o; ratio = ratio * 0.8 + o.p / 100 * 0.2; }

    extra.right = right; pct = toBand(band, ratio);
  } else if (sk === "write"){
    if (set.part2 && PRX.p1 != null){ PRX.p2 = PRX.text; }
    const txt = set.part2 && PRX.p1 != null ? PRX.p1 + "\n\n" + PRX.text : PRX.text, sents = txt.split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(Boolean), nW = wordsOf(txt).length;
    const allPts = set.part2 ? set.pts.concat(set.part2.pts) : set.pts;
    const cov = allPts.map(p => p[1].test(txt)); extra.cov = cov;
    const minW = set.min + (set.part2 && PRX.p1 != null ? set.part2.min : 0);
    const lenFit = nW < minW ? nW / minW : nW > (set.max + (set.part2 ? set.part2.min * 2 : 0)) * 1.5 ? 0.85 : 1;
    const mk = []; const seen = new Set(); sents.forEach(x => findMistakes(x, true).forEach(m => { if (!seen.has(m.orig) && mk.length < 5){ seen.add(m.orig); mk.push(m); } }));
    extra.mk = mk; extra.nW = nW;
    const org = (/\n\s*\n/.test(txt.trim()) || sents.length >= 4 ? 0.5 : 0.2) + (/^\s*(dear|hi|hello)\b/i.test(txt) ? 0.25 : 0) + (/\b(regards|faithfully|sincerely|love|thank)\b[\s\S]{0,40}$/i.test(txt) ? 0.25 : 0);
    extra.rc = rateCriteria({texts:sents.length ? sents : [txt], mode:"write", target:(set.min + set.max) / 2, task:cov.filter(Boolean).length / cov.length * lenFit, org:Math.min(1, org), mistakes:mk.filter(m => m.key !== "capitals").length});
    pct = honestPct(extra.rc.pct, sents.length ? sents : [txt], true, "write", BAND_RANGE[band][1]);
    extra.rc.pct = pct; extra.rc.lv = levelOf(pct); addMistakes(mk, set.title);
  } else {
    const said = PRX.typed ? (PRX.text || "") : (PRX.finals.join(". ") + (PRX.interim ? ". " + PRX.interim : ""));
    extra.said = said; const secs = PRX.startAt ? Math.max(1, (Date.now() - PRX.startAt) / 1000) : 0;
    const conf = PRX.conf.length ? PRX.conf.reduce((a, b) => a + b, 0) / PRX.conf.length : null;
    if (set.kind === "inter"){
      const answers = PRX.ians || [], all = answers.filter(Boolean).join(". ");
      const sents = all.split(/(?<=[.!?])\s+/).filter(Boolean);
      const mk = []; sents.forEach(x => findMistakes(x, PRX.typed).forEach(m => { if (mk.length < 6 && m.key !== "capitals") mk.push(m); }));
      const errs = sents.reduce((a, x) => a + findMistakes(x, PRX.typed).filter(m => m.key !== "capitals").length, 0);
      extra.said = set.iq.map((q, i) => `${q}\n→ ${answers[i] || "—"}`).join("\n\n");
      extra.rc = rateCriteria({texts:sents.length ? sents : [all || "—"], mode:"speak", conf, mistakes:errs, target:set.sec * 2.2 * set.iq.length / 2});
      extra.cov = set.iq.map((q, i) => wordsOf(answers[i] || "").length >= Math.round(set.sec / 4) && !ideaCheck(q, answers[i], (set.iqIdeas || [])[i]));
      extra.mk = mk; extra.secs = Math.round(secs);
      const acc = Math.max(0.2, 1 - 0.5 * errs / Math.max(1, answers.length));
      pct = Math.min(BAND_RANGE[band][1], Math.round(extra.rc.pct * (0.4 + 0.6 * acc) * (0.5 + 0.5 * extra.cov.filter(Boolean).length / extra.cov.length)));
      extra.rc.pct = pct; extra.rc.lv = levelOf(pct);
      addMistakes(mk, set.title);
    } else if (set.kind === "read"){
      const o = overlap(said, set.text); extra.read = o;
      const ratio = o.p / 100 * (conf ? 0.75 + 0.25 * conf : 1);
      pct = toBand(band, ratio);
    } else {
      const sents = said.split(/(?<=[.!?])\s+/).filter(Boolean);
      const mk = []; sents.forEach(x => findMistakes(x, PRX.typed).forEach(m => { if (mk.length < 4 && m.key !== "capitals") mk.push(m); }));
      const nW = wordsOf(said).length, wpm = !PRX.typed && secs > 5 ? Math.round(nW / (secs / 60)) : null;
      extra.rc = rateCriteria({texts:sents.length ? sents : [said], mode:"speak", wpm, conf, mistakes:mk.length, target:band === "A" ? 40 : band === "B" ? 80 : 120});
      extra.cov = set.pts.map(p => p[1].test(said)); extra.mk = mk; extra.secs = Math.round(secs); extra.wpm = wpm;
      pct = honestPct(extra.rc.pct * (0.7 + 0.3 * extra.cov.filter(Boolean).length / extra.cov.length), sents.length ? sents : [said], PRX.typed, "speak", BAND_RANGE[band][1]);
      extra.rc.pct = pct; extra.rc.lv = levelOf(pct);
      addMistakes(mk, set.title);
    }
  }
  PRX.pct = pct; PRX.extra = extra;
  // record and gently update the learner's level for this skill
  S.prxDone = S.prxDone || {}; S.prxDone[sk] = (S.prxDone[sk] || []).filter(x => x !== set.id).concat(set.id).slice(-20);
  S.prxHist = S.prxHist || {}; (S.prxHist[sk] = S.prxHist[sk] || []).push({id:set.id, pct, date:today()}); S.prxHist[sk] = S.prxHist[sk].slice(-30);
  if (S.results){ const old = S.results[sk]; S.results[sk] = Math.round(old * 0.8 + pct * 0.2); PRX.newLvl = S.results[sk]; }
  save(); earn(10); go("prxDone"); window.scrollTo(0, 0);
}

// ---------------- screens ----------------
Object.assign(SCREENS, {
  skills(){
    const r = S.results ? scores() : null, h = S.prxHist || {};
    return topBar({title:t("learn") || "Learn"}) + `<main>
      <h2>${t("skillsTitle")}</h2><p class="muted">${t("skillsIntro")}</p>
      <div class="skgrid">${SK.map(k => { const last = (h[k] || []).slice(-1)[0], b = prxBand(k);
        return `<button class="skbtn sk-${k}" data-a="prxOpen" data-v="${k}"><span class="skic">${SKI[k]}</span><b>${t(k)}</b>
          <span class="small">${r ? t("yourLvl",{lv:levelOf(r[k])}) : t("band" + b)}</span>
          ${last ? `<span class="small muted">${t("lastScore",{x:levelOf(last.pct) + " · " + last.pct + "%"})}</span>` : ""}</button>`; }).join("")}</div>
      <label class="row small" style="gap:8px;margin:6px 0"><input type="checkbox" data-a="toggleOnce" ${S.examOnce ? "checked" : ""}> ${t("examOnce")}</label>
      <button class="convcard" data-a="startLesson"><span class="face">👋</span><span class="grow"><b class="ctitle">${t("guidedLesson")}</b></span><span class="go">›</span></button>
      <button class="convcard" data-a="openExam"><span class="face">🎓</span><span class="grow"><b class="ctitle">${t("examTitle")}</b><span class="muted small">${t("examHome")}</span></span><span class="go">›</span></button>
    </main>${nav("learn")}`;
  },
  prxPick(){
    const sk = PRX.skill, cur = prxBand(sk);
    return topBar({back:"openSkills", title:`${SKI[sk]} ${t(sk)}`}) + `<main>
      <p class="q">${t("levelPick")}</p><p class="note small">⏱ ${t("timeRule")}</p>
      ${["A","B","C"].map(b => `<button class="convcard ${b === cur ? "aicard" : ""}" data-a="prxGo" data-v="${b}"><span class="face">${b === "A" ? "🌱" : b === "B" ? "🌿" : "🌳"}</span><span class="grow"><b class="ctitle">${t("band" + b)}</b>
        <span class="muted small">${sk === "listen" ? t("lxDesc" + b) : `⏱ ${PRX_MIN[sk][b]} min · ${PRACTICE[sk][b].map(x => esc(x.title)).join(" · ")}`}</span></span><span class="go">›</span></button>`).join("")}
    </main>${nav("learn")}`;
  },
  prx(){
    const sk = PRX.skill, set = PRX.set, head = topBar({back:"openSkills", title:`${SKI[sk]} ${esc(set.title)}`});
    const chip = `<div class="row"><span class="chip">${t("band" + PRX.band)}</span><span class="grow"></span>${PRX.end ? clockHTML("prxclock", PRX.end) : ""}</div>`;
    if (sk === "read" || sk === "listen"){
      if (PRX.i >= set.qs.length){   // listening dictation step
        return head + `<main>${chip}<p class="q">✍️ ${t("dictTask")}</p>
          <div class="row" style="gap:8px"><button class="btn play" data-a="prxDictPlay" ${(PRX.dictPlays || 0) >= prxMaxPlays() ? "disabled" : ""}>🔊 ${t("play")}</button><span class="muted small">${t("playsLeft",{n:prxMaxPlays() - (PRX.dictPlays || 0)})}</span></div>
          <textarea id="prxdict" placeholder="${t("typeHere")}" spellcheck="false" autocorrect="off" autocapitalize="off">${esc(PRX.dictText || "")}</textarea></main>
          <div class="foot"><button class="btn primary big" data-a="prxDictDone">${t("check")}</button></div>`;
      }
      const q = set.qs[PRX.i];
      if (sk === "listen" && set.kind === "dialogue" && PRX.stage !== "qs"){
        const who = ["f", "m"].filter(w => set.lines.some(l => l[0] === w));
        const stage = `<div class="dlg">${who.map(w => `<div class="spk ${PRX.speaking === w ? "on" : ""}" data-who="${w}"><img src="${PARTNER_PHOTO[w]}" alt=""><b>${PARTNERS[w].name}</b></div>`).join("")}</div>`;
        if (PRX.stage === "intro") return head + `<main>${chip}<div class="cue"><p class="q">🎧 ${esc(set.title)}</p><p class="small">${t("dlgRule",{n:set.qs.length})}</p></div>${stage}
          <p class="note small">${t("dlgTip")}</p><textarea id="dlgnotes" placeholder="${t("notes")}" spellcheck="false">${esc(PRX.notes || "")}</textarea></main>
          <div class="foot"><button class="btn primary big" data-a="prxDlgPlay">▶ ${t("dlgStart")}</button></div>`;
        return head + `<main>${chip}${stage}<p class="center"><span class="livebox"><span class="dot"></span> ${t("dlgListening")}</span></p><p class="center muted small" id="dlgn">${t("lineOf",{a:PRX.lineN || 1, b:set.lines.length})}</p>
          <textarea id="dlgnotes" placeholder="${t("notes")}" spellcheck="false">${esc(PRX.notes || "")}</textarea></main>`;
      }
      const dlgQs = sk === "listen" && set.kind === "dialogue";
      const src = sk === "read" ? `<div class="passage">${esc(set.text).replace(/\n/g, "<br>").replace("[GAP]", '<b class="gapmark">[ ? ]</b>')}</div>`
        : dlgQs ? `${PRX.noAudio ? `<p class="note small">${t("noAudioRead")}</p><div class="passage small">${set.lines.map(l => `<b>${PARTNERS[l[0]].name}:</b> ${esc(l[1])}`).join("<br>")}</div>` : `<p class="muted small">${t("dlgAnswer")}</p>`}${PRX.notes ? `<p class="small muted">📝 ${esc(PRX.notes)}</p>` : ""}`
        : `<p class="muted small">${t("clipTask")}</p><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn play" data-a="prxPlay" data-v="0.9" ${!PRX.fb && PRX.plays >= prxMaxPlays() ? "disabled" : ""}>🔊 ${t(PRX.plays ? "playAgain" : "play")}</button><button class="btn ghost" data-a="prxPlay" data-v="0.7" ${!PRX.fb && PRX.plays >= prxMaxPlays() ? "disabled" : ""}>🐢 ${t("playSlow")}</button><span class="muted small">${PRX.fb ? "" : t("playsLeft",{n:prxMaxPlays() - PRX.plays})}</span></div>
          ${PRX.fb && PRX.showT ? `<div class="passage small">${esc(q.audio)}</div>` : PRX.fb ? `<button class="linkbtn" data-a="prxShowT">${t("showText")}</button>` : ""}`;
      const opts = q.gap ? `<input type="text" id="prxgap" class="gapin" value="${esc(PRX.gapText || "")}" placeholder="${t("typeHere")}" ${PRX.fb ? "disabled" : ""} autocomplete="off" autocapitalize="off">`
        : `<div class="opts">${q.opts.map((o, k) => { const cls = PRX.fb ? (k === q.ans ? "on right" : k === PRX.sel ? "wrong" : "") : (PRX.sel === k ? "on" : "");
        return `<button class="opt ${cls}" data-a="prxSel" data-v="${k}" ${PRX.fb ? "disabled" : ""}>${esc(o)}</button>`; }).join("")}</div>`;
      const fb = PRX.fb ? `<div class="fb ${PRX.fb}"><b>${PRX.fb === "good" ? "✓ " + t("good") : t("answerIs") + " " + esc(q.gap ? q.gap[0] : q.opts[q.ans])}</b><p class="small"><b>${t("whyRight")}</b> ${esc(q.why)}</p></div>` : "";
      return head + `<main>${chip}${sk === "read" ? `<p class="muted small">${t("readTask")}</p>` : ""}${src}
        <p class="small muted">${t("qOf",{a:PRX.i + 1, b:set.qs.length})}</p><p class="q">${esc(q.q)}</p>${opts}${fb}</main>
        <div class="foot">${PRX.fb ? `<button class="btn primary big" data-a="prxNext">${t("next")} →</button>` : `<button class="btn primary big" data-a="prxCheck" ${PRX.sel === null && !q.gap ? "disabled" : ""}>${t("check")}</button>`}</div>`;
    }
    if (sk === "write"){
      const nW = wordsOf(PRX.text).length;
      const p2 = set.part2 && PRX.p1 != null;
      if (p2) return head + `<main>${chip}<div class="cue"><p class="small muted">${t("yourPart1")}</p><p class="small">${esc(PRX.p1)}</p></div>
        <div class="cue"><p class="q">${esc(set.part2.prompt)}</p><ul>${set.part2.pts.map(p => `<li>${esc(p[0])}</li>`).join("")}</ul></div>
        <textarea id="prxtext" data-prx="text" class="tall" placeholder="${t("writeHere")}" spellcheck="false">${esc(PRX.text)}</textarea>
        <p class="wc" id="prxwc">${t("wordsRange",{n:nW, a:set.part2.min, b:set.part2.min * 2})}</p></main>
        <div class="foot"><button class="btn primary big" data-a="prxSubmit" id="prxsend" ${nW >= 5 ? "" : "disabled"}>${t("submit")}</button></div>`;
      return head + `<main>${chip}<div class="cue"><p class="q">${esc(set.prompt)}</p>${set.chart ? chartSVG(set.chart) : ""}<ul>${set.pts.map(p => `<li>${esc(p[0])}</li>`).join("")}</ul>${set.part2 ? `<p class="small muted">${t("twoPartNote")}</p>` : ""}</div>
        <p class="muted small">${t("writeTask")}</p>
        <textarea id="prxtext" data-prx="text" class="tall" placeholder="${t("writeHere")}" spellcheck="false">${esc(PRX.text)}</textarea>
        <p class="wc" id="prxwc">${t("wordsRange",{n:nW, a:set.min, b:set.max})}</p></main>
        <div class="foot"><button class="btn primary big" data-a="prxSubmit" id="prxsend" ${nW >= 5 ? "" : "disabled"}>${t("submit")}</button></div>`;
    }
    // speaking
    if (set.kind === "inter"){
      const face = `<div class="dlg"><div class="spk ${PRX.stage === "asking" ? "on" : ""}" data-who="${set.who}"><img src="${PARTNER_PHOTO[set.who]}" alt=""><b>${PARTNERS[set.who].name}</b></div></div>`;
      if (!PRX.stage || PRX.stage === "qs") return head + `<main>${chip}<div class="cue"><p class="q">🗣️ ${esc(set.title)}</p><p class="small">${t("interSpeakRule",{n:set.iq.length, s:set.sec})}</p></div>${face}${PRX.typed ? `<p class="note small">${micHelp() ? micHelp() + " " + t("kbMic") : t("noMicTalk")}</p>` : ""}</main>
        <div class="foot"><button class="btn primary big" data-a="prxInterGo">▶ ${t("dlgStart")}</button></div>`;
      const live = PRX.stage === "asking" ? `<p class="center"><span class="livebox"><span class="dot"></span> ${t("listenQ")}</span></p>`
        : PRX.typed ? `<p class="note small">${micHelp() ? micHelp() + " " + t("kbMic") : t("noMicTalk")}</p><textarea id="prxtext" data-prx="text" placeholder="${t("typeHere")}" spellcheck="false">${esc(PRX.text)}</textarea>`
        : `<div class="livebox"><span class="dot"></span> ${t("listeningLive")}</div><p class="livetext" id="prxlive">${esc(PRX.finals.join(" "))}</p>`;
      return head + `<main>${chip}${face}<p class="center muted small">${t("llTurn",{a:PRX.iqI + 1, b:set.iq.length})}</p>${live}</main>
        <div class="foot">${PRX.stage === "answer" ? `<button class="btn primary big" data-a="prxInterNext">${PRX.iqI + 1 >= set.iq.length ? t("submit") : t("next") + " →"}</button>` : ""}</div>`;
    }
    const task = set.kind === "read" ? `<p class="muted small">${t("speakRead")}</p><div class="passage" style="font-size:20px">${esc(set.text)}</div>
        <button class="btn ghost" data-a="prxHear">🔊 ${t("listenFirst") || "Listen first"}</button>`
      : `<div class="cue"><p class="q">${esc(set.prompt)} ${hearBtn("prxHearQ")}</p><ul>${set.pts.map(p => `<li>${esc(p[0])}</li>`).join("")}</ul></div><p class="muted small">${t("speakTalk")}</p>`;
    const prep = PRX.sstage === "prep";
    const live = prep ? `<p class="note small">⏳ ${t(PRX.typed ? "prepType" : "prepRec", {s:PRX.prep})}</p>`
      : PRX.typed ? `<p class="note small">${micHelp() ? micHelp() + " " + t("kbMic") : t("noMicTalk")}</p><textarea id="prxtext" data-prx="text" placeholder="${t("typeHere")}" spellcheck="false">${esc(PRX.text)}</textarea>`
      : PRX.rec ? `<div class="livebox"><span class="dot"></span> ${t("listeningLive")}</div><p class="livetext" id="prxlive">${esc(PRX.finals.join(" "))}</p><p class="small muted">${t("autoSend")}</p>` : "";
    const btn = prep ? `<button class="btn sunbtn big" data-a="prxRecStart">🎤 ${t("startNow")}</button>`
      : PRX.typed ? `<button class="btn primary big" data-a="prxSpeakDone">${t("submit")}</button>`
      : PRX.rec ? `<button class="btn primary big" data-a="prxSpeakDone">✅ ${t("doneSend")}</button>` : `<button class="btn sunbtn big" data-a="prxRecStart">🎤 ${t("startRec")}</button>`;
    return head + `<main>${chip}${task}${live}</main><div class="foot">${btn}</div>`;
  },
  prxDone(){
    const sk = PRX.skill, set = PRX.set, x = PRX.extra, lv = levelOf(PRX.pct), b = PRX.band;
    let body = integNote() + (PRX.used ? `<p class="note small">${PRX.timeUp ? "⏰ " + t("timeRanOut", {m:PRX.mins}) : "⏱ " + t("timeUsed", {u:mmss(PRX.used), m:PRX.mins})}</p>` : "");
    if (sk === "read" || sk === "listen"){
      body += `<div class="card"><p class="q">🔎 ${t("reviewAns")}</p>${set.qs.map((q, i) => { const ok = prxRight(q, PRX.answers[i]);
        return `<div class="mk"><p><b>${ok ? "✓" : "✗"} ${esc(q.q)}</b></p>${ok ? "" : `<p class="small">${t("youChose",{x:esc(q.gap ? ((PRX.answers[i] || {}).gap || "—") : (q.opts[PRX.answers[i]] || "—"))})}</p>`}<p class="small">✅ ${esc(q.gap ? q.gap[0] : q.opts[q.ans])}</p><p class="small muted">${esc(q.why)}</p></div>`; }).join("")}</div>`;
      if (x.dict) body += `<div class="card"><p class="q">✍️ ${t("dictTask")}</p><p>${t("dictScore",{p:x.dict.p})}</p><p class="small">✅ ${esc(set.dict)}</p>${x.dict.missed.length ? `<p class="small muted">${t("missedWords")} ${esc(x.dict.missed.join(", "))}</p>` : ""}</div>`;
      if (sk === "listen") body += `<div class="card"><p class="q">🗒 ${t("transcript")}</p><p class="small">${set.kind === "dialogue" ? set.lines.map(l => `<b>${PARTNERS[l[0]].name}:</b> ${esc(l[1])}`).join("<br>") : set.qs.map((q, i) => `${i + 1}. ${esc(q.audio)}`).join("<br>")}</p></div>`;
      if (PRX.late) body += `<p class="note small">⏰ ${t("lateN",{n:PRX.late})}</p>`;
    } else if (sk === "write" || (sk === "speak" && (set.kind === "talk" || set.kind === "inter"))){
      const pts = set.part2 && sk === "write" ? set.pts.concat(set.part2.pts) : set.pts;
      const errs = (x.mk || []).length;
      if (set.kind === "inter"){
        const ans = PRX.ians || [], minA = Math.round(set.sec * 1.1);
        const revs = set.iq.map((q, i) => answerRevision(q, ans[i] || "", b === "A" ? "A2" : b === "B" ? "B1" : "C1", PRX.typed, (set.iqIdeas || [])[i]));
        PRX.irev = revs.map(r => r.text.replace(/⟨([^⟩]*)⟩/g, (m, x) => slotW(x))); PRX.iissue = revs;
        const todo = fullMarksTodo({mode:"speak", rc:x.rc, text:ans.join(". "), errs, extra:set.iq.map((q, i) => wordsOf(ans[i] || "").length < minA ? t("fm_answerQ", {q:esc(q), n:minA}) : "").filter(Boolean)});
        body += `<div class="card fm"><p class="q">🏁 ${t("fmTitle")}</p>${set.iq.map((q, i) => { const a = (ans[i] || "").trim(), f = fixText(a, PRX.typed);
          return `<div class="fmq"><p class="small"><b>${i + 1}. ${esc(q)}</b></p>
            <p class="fmlab">🗣️ ${t("fmYouSaid")}</p><div class="fmtext">${a ? diffHTML(a, f, "old") : "—"}</div>
            ${a && norm(f) !== norm(a) ? `<p class="fmlab">✏️ ${t("fmCorrected")}</p><div class="fmtext">${diffHTML(a, f, "new")}</div>` : ""}
            ${PRX.iissue[i].issue ? `<p class="note small warnnote">⚠️ ${t("idea_" + PRX.iissue[i].issue, {r:esc(PRX.iissue[i].reason || "")})}</p>` : ""}
            ${PRX.iissue[i].issue && (set.iqIdeas || [])[i] ? `<p class="fmlab">💡 ${t("ideasToUse")}</p><ul class="small">${set.iqIdeas[i].map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            <p class="fmlab">🏆 ${t("fmRevised")}</p><div class="fmtext">${slotsIn(diffHTML(a, PRX.irev[i], "new"))}</div><button class="btn ghost small" data-a="fmHearI" data-v="${i}">🔊 ${t("play")}</button></div>`; }).join("")}
          <p class="small muted">${t("fmRevHelp")}</p>
          <p class="fmlab">🎯 ${t("fmTodo")}</p><ul class="small fmtodo">${todo.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
      } else {
        const text = sk === "write" ? (set.part2 && PRX.p1 != null ? PRX.p1 + "\n\n" + (PRX.p2 || "") : PRX.text) : (x.said || "");
        const minW = sk === "write" ? set.min + (set.part2 ? set.part2.min : 0) : (b === "A" ? 40 : b === "B" ? 80 : 120);
        const kind = sk !== "write" ? "talk" : /\b(email|letter|note|message)\b/i.test(set.prompt) ? "email" : /\b(opinion|agree|essay|view|for or against|discuss)\b/i.test(set.prompt) ? "essay" : "report";
        body += fullMarksCard({mode:sk === "write" ? "write" : "speak", text, typed:sk === "write" || PRX.typed,
          revise:{pts, cov:x.cov, minW, kind, informal:b === "A", task:set.prompt, level:b === "A" ? "A2" : b === "B" ? "B1" : "C1"},
          todo:fullMarksTodo({mode:sk === "write" ? "write" : "speak", rc:x.rc, text, pts, cov:x.cov, minW, errs, kind:set.min < 60 ? "short" : ""})});
        if (x.wpm) body += `<p class="small muted">${t("pace",{n:x.wpm})}</p>`;
      }
      body += critBlock(x.rc) + mistakesCard(x.mk);
    } else {
      body += fullMarksCard({mode:"speak", text:x.said || "", target:set.text,
        todo:x.read.missed.length ? [t("fm_readMissed", {w:esc([...new Set(x.read.missed)].slice(0, 8).join(", "))}), t("fm_clear")] : [t("fm_full")]});
      body += `<div class="card"><p class="q">🎯 ${t("accuracy",{p:x.read.p})}</p><p class="small">${esc(set.text)}</p>${x.read.missed.length ? `<p class="small">${t("missedWords")} <b>${esc([...new Set(x.read.missed)].slice(0, 8).join(", "))}</b></p>` : ""}<p class="small muted">${t("youSaid")}: ${esc(x.said || "—")}</p></div>`;
    }
    const tips = TIPS[sk][b].map(tp => `<li>${esc(tp[L()])}</li>`).join("");
    const up = b !== "C" && PRX.pct >= BAND_RANGE[b][1] - 3, down = b !== "A" && PRX.pct < BAND_RANGE[b][0];
    return topBar({back:"openSkills", title:`${SKI[sk]} ${t(sk)}`}) + `<main>
      <div class="overall"><span>${t("resultTitle")} · ${esc(set.title)}</span><span class="num">${lv} · ${PRX.pct}%</span>${bar(PRX.pct)}
        <span class="small">${x.right != null ? t("correctN",{n:x.right, m:set.qs.length}) + " · " : ""}${t("showsLevel",{lv})}</span></div>
      ${PRX.newLvl != null ? `<p class="note small">📈 ${t("levelUpdated",{skill:t(sk).toLowerCase(), lv:levelOf(PRX.newLvl), pct:PRX.newLvl})}</p>` : ""}
      ${body}
      <div class="card"><p class="q">🧭 ${t("nextSteps")}</p><ul>${tips}</ul>
        ${up ? `<p class="small">🚀 ${t("tooEasy")}</p><button class="btn ghost" data-a="prxGo" data-v="${b === "A" ? "B" : "C"}">${t("nextLevel")}</button>` : ""}
        ${down ? `<p class="small">🌱 ${t("tooHard")}</p><button class="btn ghost" data-a="prxGo" data-v="${b === "C" ? "B" : "A"}">${t("lowerLevel")}</button>` : ""}</div>
    </main><div class="foot"><button class="btn ghost" data-a="prxGo" data-v="${b}">${t("anotherTask")}</button><button class="btn primary" data-a="openSkills">${t("backSkills")}</button></div>`;
  }
});
Object.assign(A, {
  openSkills(){ prxStopRec(); if (DLG_PLAYING) DLG_PLAYING.stop(); if (PRX){ PRX.end = 0; PRX.stage = "left"; } PRX = null; go("skills"); },
  prxOpen(v){ PRX = {skill:v}; go("prxPick"); },
  prxGo(v){ const sk = PRX.skill; S.prxBand = Object.assign({}, S.prxBand, {[sk]:v}); save(); prxStopRec(); prxStart(sk, v); },
  toggleOnce(){ S.examOnce = !S.examOnce; save(); render(); },
  prxPlay(v){ prxPlay(+v || 0.9); },
  prxShowT(){ PRX.showT = true; render(); },
  prxSel(v){ if (!PRX.fb){ PRX.sel = +v; render(); } },
  prxCheck(){ const q = PRX.set.qs[PRX.i];
    if (q.gap){ const el = document.getElementById("prxgap"); PRX.gapText = el ? el.value : ""; const ok = llMarkGap(PRX.gapText, {ans:q.gap}) === 1; PRX.answers[PRX.i] = {gap:PRX.gapText, ok}; PRX.fb = ok ? "good" : "no"; render(); return; }
    PRX.answers[PRX.i] = PRX.sel; PRX.fb = PRX.sel === q.ans ? "good" : "no"; if (PRX.skill === "listen") PRX.end = 0; render(); },
  prxNext(){
    PRX.i++; PRX.sel = null; PRX.fb = null; PRX.showT = false; PRX.plays = 0; PRX.gapText = "";
    if (PRX.i >= PRX.set.qs.length && !(PRX.skill === "listen" && PRX.set.dict)) return prxFinish();
    if (PRX.skill === "listen") prxQClock(PRX.i >= PRX.set.qs.length ? DICT_SEC : null);
    render(); window.scrollTo(0, 0);
  },
  prxDlgPlay(){ prxDlgPlay(); },
  prxDictPlay(){ if ((PRX.dictPlays || 0) >= prxMaxPlays()){ toast(t("twoPlays")); return; } PRX.dictPlays = (PRX.dictPlays || 0) + 1; const keep = C; C = {partner:"f"}; speak(PRX.set.dict, 0.8); C = keep; render(); },
  prxDictDone(){ const el = document.getElementById("prxdict"); PRX.dictText = el ? el.value : ""; prxFinish(); },
  prxSubmit(){ const el = document.getElementById("prxtext"); if (el) PRX.text = el.value; if (wordsOf(PRX.text).length < 5) return;
    if (PRX.set.part2 && PRX.p1 == null){   // two-part writing: a follow-up question on the same topic
      PRX.p1 = PRX.text; PRX.text = ""; PRX.end = Date.now() + PRX.set.part2.mins * 60000; PRX.mins = PRX.set.part2.mins; PRX.warned = false; startClock(); render(); window.scrollTo(0, 0); return; }
    prxFinish(); },
  prxInterGo(){ PRX.iqI = 0; PRX.ians = []; prxInterAsk(); },
  prxInterNext(){ prxInterNext(); },
  prxRecStart(){ if (PRX.sstage) prxAutoRec(); else { PRX.finals = []; PRX.conf = []; PRX.startAt = Date.now(); prxListen(); } },
  prxSpeakDone(){ if (PRX.sstage) prxSendSpeech(); else { const el = document.getElementById("prxtext"); if (el) PRX.text = el.value; prxStopRec(); prxFinish(); } },
  prxHear(){ speak(PRX.set.text, 0.85); },
  fmHear(){ const keep = C; C = {partner:S.partner || "f"}; speak(window.__fmModel || "", 0.9); C = keep; },
  fmHearI(v){ const keep = C; C = {partner:S.partner || "f"}; speak(plainRevised(PRX.irev[+v]), 0.9); C = keep; },
  prxHearModel(){ speak(PRX.set.model, 0.9); }
});
document.addEventListener("input", e => {
  const el = e.target; if (el.dataset.prx !== "text" || !PRX) return;
  PRX.text = el.value; const n = wordsOf(el.value).length, set = PRX.set;
  const wc = document.getElementById("prxwc"); if (wc && set.min) wc.textContent = t("wordsRange",{n, a:set.min, b:set.max});
  const b = document.getElementById("prxsend"); if (b) b.disabled = n < 5;
});

document.addEventListener("input", e => { if (e.target.id === "dlgnotes" && PRX) PRX.notes = e.target.value; });
document.addEventListener("input", e => {
  const el = e.target; if (!T || S.screen !== "test") return;
  if (el.dataset.in === "heard") T.heard = el.value.trim();
  else if (el.dataset.in === "typed"){
    T.typed = el.value;
    const wc = document.getElementById("wc"); if (wc) wc.textContent = t("wordsN",{n:el.value.trim().split(/\s+/).filter(Boolean).length});
  } else if (el.dataset.ct !== undefined) T.ct[+el.dataset.ct] = el.value;
  else return;
  const b = document.querySelector('[data-a="testNext"]'); if (b) b.disabled = !canGoT();
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "cin"){ e.preventDefault(); A.convSend(); }
});
document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]");
  if (!el || el.disabled) return;
  const fn = A[el.dataset.a];
  if (fn) fn(el.dataset.v, el);
});
if (["convo","fbWait","drill"].includes(S.screen)) S.screen = "talk";
if (["bs","bsDone","lt","ltDone","wt","wtDone"].includes(S.screen)) S.screen = "exam";
if (S.screen === "mkReview") S.screen = "home";
if (["prx","prxDone","prxPick"].includes(S.screen)) S.screen = "skills";
// Install on any device: one-tap install where the browser allows it, clear steps everywhere else
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; if (["home","welcome"].includes(S.screen) || !S.profile) render(); });
window.addEventListener("appinstalled", () => { installEvt = null; S.installed = true; save(); render(); });
const isInstalled = () => { try { return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; } catch(e){ return false; } };
function platform(){
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && "ontouchend" in document)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/KaiOS/.test(ua)) return "kaios";
  return "desktop";
}
function speakOffCard(){
  if (!SR || S.hideSpkTip || srLocal() || SR_LOCAL.state === "unknown") return "";
  if (SR_LOCAL.state === "downloadable" || SR_LOCAL.state === "downloading")
    return `<div class="card"><div class="row"><b class="grow">🎤 ${t("spkOffTitle")}</b><button class="linkbtn small" data-a="hideSpkTip">✕</button></div>
      <p class="small muted">${t("spkOffWhy")}</p>${SR_LOCAL.state === "downloading" ? `<p class="small">⏳ ${t("spkOffWait")}</p>` : `<button class="btn primary" data-a="srInstall">⬇️ ${t("spkOffBtn")}</button>`}</div>`;
  return `<div class="card"><div class="row"><b class="grow">🎤 ${t("spkOffTitle")}</b><button class="linkbtn small" data-a="hideSpkTip">✕</button></div><p class="small muted">${t("kbMicLong")}</p></div>`;
}
function inAppCard(){
  if (!window.IN_APP_BROWSER || S.hideInApp) return "";
  const android = /Android/i.test(navigator.userAgent);
  return `<div class="card install"><div class="row"><b class="grow">🌐 ${t("inAppTitle")}</b><button class="linkbtn small" data-a="hideInApp">✕</button></div>
    <p class="small muted">${t("inAppWhy")}</p>${android ? `<a class="btn primary" href="${esc(window.CHROME_URL)}">${t("openChrome")}</a>` : `<p class="small">${t("inAppIos")}</p>`}</div>`;
}
function installCard(){
  if (isInstalled() || S.installed || S.hideInstall || !/^https?:$/.test(location.protocol) || window.top !== window) return "";
  const pf = platform();
  const steps = installEvt ? "" : `<p class="small">${t("inst_" + pf)}</p>`;
  return `<div class="card install"><div class="row"><span class="toplogo">${APP_ICON}</span><b class="grow">${t("instTitle")}</b><button class="linkbtn small" data-a="hideInstall">✕</button></div>
    <p class="small muted">${t("instWhy")}</p>${S.offlineReady ? `<p class="small">✅ ${t("offReady")}</p>` : ""}<p class="small muted">${t("offTip")}</p>${installEvt ? `<button class="btn primary big" data-a="doInstall">⬇️ ${t("instBtn")}</button>` : steps}
    ${pf === "android" || pf === "desktop" ? `<a class="btn ghost" href="SautiLearn.apk" download>📦 ${t("apkBtn")}</a><p class="muted small">${t("apkWhy")}</p>` : ""}</div>`;
}
Object.assign(A, {
  async doInstall(){ if (!installEvt) return; installEvt.prompt(); try { const r = await installEvt.userChoice; if (r && r.outcome === "accepted"){ S.installed = true; save(); } } catch(e){} installEvt = null; render(); },
  hideInstall(){ S.hideInstall = true; save(); render(); }
});
if (S.profile) checkStreak();   // after a reload, go back to the Talk list (saved talks can be resumed there)
render();
try { const sp = document.getElementById("splash"); if (sp) sp.remove(); } catch(e){}
// Offline: keep the app on the device after the first visit (not inside preview frames, where it is refused)
try { if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && window.top === window){
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("message", e => { if (e.data === "offline-ready" && !S.offlineReady){ S.offlineReady = true; save(); toast(t("offReady")); render(); } });
} } catch(e){}
setTimeout(() => LX.update(), 6000);   // new listening questions, at most once a day
srLocalCheck().then(() => { if (S.screen === "home") render(); });
addEventListener("online", () => render()); addEventListener("offline", () => render());
checkHub().then(() => { if (!HUB.ai && S.lai && LAI.state === "off") laiStart(S.lai); else if (S.screen === "talk") render(); });
