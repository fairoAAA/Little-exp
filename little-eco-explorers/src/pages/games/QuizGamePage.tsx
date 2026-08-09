import { useState, useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw, CheckCircle2, XCircle, ArrowRight, Lock, Trophy } from "lucide-react";

const allQuestions = [

    { id: 1, question: "Plastik yo‘q bo‘lishi uchun qancha vaqt kerak?", options: ["1 yil","10 yil","100–500 yil","1 oy"], correct: 2, explanation: "Plastik shishaning parchalanishi uchun 100–500 yil kerak bo‘ladi.", emoji: "🍶" },

  { id: 2, question: "WWF ramzi qaysi hayvon?", options: ["Yo‘lbars","Panda","Fil","Sher"], correct: 1, explanation: "Katta panda WWF ramzi.", emoji: "🐼" },

  { id: 3, question: "Qaysi energiya manbasi qayta tiklanmaydi?", options: ["Quyosh","Shamol","Neft","Suv"], correct: 2, explanation: "Neft — qayta tiklanmaydigan manba.", emoji: "⚡" },

  { id: 4, question: "1 tonna qog‘oz uchun necha daraxt kerak?", options: ["1–2","5–10","17–20","50"], correct: 2, explanation: "1 tonna qog‘oz uchun 17–20 daraxt kerak.", emoji: "🌲" },

  { id: 5, question: "O‘simliklar qaysi gaz chiqaradi?", options: ["CO2","Azot","O2","Geliy"], correct: 2, explanation: "O‘simliklar kislorod chiqaradi.", emoji: "🌳" },

  { id: 6, question: "Batareyalarni qayerga tashlash kerak?", options: ["Oddiy axlatga","Maxsus konteynerga","Unitazga","Ko‘chaga"], correct: 1, explanation: "Batareyalar zararli modda tashlaydi, maxsus konteynerda bo‘lishi kerak.", emoji: "🔋" },

  { id: 7, question: "Qaysi mamlakat chiqindilarni qayta ishlashda yetakchi?", options: ["AQSh","Xitoy","Germaniya","Rossiya"], correct: 2, explanation: "Germaniya chiqindilarning 65 % dan ortig‘ini qayta ishlaydi.", emoji: "🇩🇪" },

  { id: 8, question: "Yer yuzining necha foizi suv bilan qoplangan?", options: ["50 %","71 %","30 %","90 %"], correct: 1, explanation: "Yer yuzining 71 % qismi suv bilan qoplangan.", emoji: "🌊" },

  { id: 9, question: "Karbon izi nima?", options: ["Ko‘mir izi","CO2 miqdori","Qora dog‘","Dinozavr izi"], correct: 1, explanation: "Karbon izi — biz ishlab chiqaradigan CO2 miqdori.", emoji: "👣" },

  { id: 10, question: "Qaysi dengiz qurib bormoqda?", options: ["Qora dengiz","Orol dengizi","O‘rta dengiz","Qizil dengiz"], correct: 1, explanation: "Orol dengizi deyarli qurib qolgan.", emoji: "🏜️" },



  { id: 11, question: "Har yili okeanga qancha plastik tushadi?", options: ["100 ming tonna","1 mln tonna","8 mln tonna","100 tonna"], correct: 2, explanation: "Okeanga har yili ~8 mln tonna plastik tushadi.", emoji: "🐋" },

  { id: 12, question: "Kompost nima?", options: ["Plastik","Organik chiqindidan o‘g‘it","Kimyoviy","Hayvonlar uchun ozuqa"], correct: 1, explanation: "Kompost — organik chiqindilardan tayyorlangan o‘g‘it.", emoji: "🌱" },

  { id: 13, question: "Qaysi qush orqaga uchadi?", options: ["Chumchuq","Kolibri","Burgut","Kabutar"], correct: 1, explanation: "Kolibri orqaga uchishi mumkin.", emoji: "🐦" },

  { id: 14, question: "Global isish natijasida nima bo‘ladi?", options: ["Okean soviydi","Muzlik eriydi","Daraxt o‘sadi tez","Hayvonlar ko‘payadi"], correct: 1, explanation: "Muzliklar eriydi va iqlim o‘zgaradi.", emoji: "🧊" },

  { id: 15, question: "Qaysi hayvon odamlar sababi bilan yo‘q bo‘lgan?", options: ["It","Mushuk","Dodo","Chumchuq"], correct: 2, explanation: "Dodo qushi ov tufayli yo‘q bo‘lgan.", emoji: "🦤" },

  { id: 16, question: "Qaysi energiya manbasi ifloslantirmaydi?", options: ["Neft","Shamol","Gaz","Ko‘mir"], correct: 1, explanation: "Shamol energiyasi ifloslanmaydi.", emoji: "💨" },

  { id: 17, question: "Qaysi chiqindi suvni ifloslantiradi?", options: ["Plastik","Qog‘oz","Shisha","Metall"], correct: 0, explanation: "Plastik chiqindi suvni ifloslantiradi.", emoji: "💧" },

  { id: 18, question: "Qaysi energiya manbasi cheksiz?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi cheksiz manbadir.", emoji: "☀️" },

  { id: 19, question: "Qaysi hayvonlar himoya qilinadi?", options: ["Yo‘lbars","Panda","Fil","Barchasi"], correct: 3, explanation: "Barcha bu turlar himoyaga muhtoj.", emoji: "🐾" },

  { id: 20, question: "Qaysi chiqindini qayta ishlash oson?", options: ["Plastik","Metall","Shisha","Barchasi"], correct: 3, explanation: "Barcha moddalar qayta ishlanishi mumkin.", emoji: "♻️" },



  { id: 21, question: "Ekologiya so‘zi nimani anglatadi?", options: ["Uy","Oila","Atrof‑muhit bilan aloqa","Hech biri"], correct: 2, explanation: "Ekologiya atrof‑muhit va organizmlar munosabatini o‘rganadi.", emoji: "🌍" },

  { id: 22, question: "Ozon qatlami nima uchun muhim?", options: ["CO2 chiqaradi","Radiatsiyani bloklaydi","Namlik oshiradi","Hech biri"], correct: 1, explanation: "Ozon qatlami ultrabinafsha nurlarni bloklaydi.", emoji: "🛡️" },

  { id: 23, question: "Qaysi kun atrof‑muhitni himoya kuni sifatida nishonlanadi?", options: ["5 may","5 iyun","10 iyun","15 iyun"], correct: 1, explanation: "5 iyun — Jahon atrof‑muhit kuni.", emoji: "📅" },

  { id: 24, question: "Qaysi gaz issiqxona effektini kuchaytiradi?", options: ["Oksigen","Metan","Azot","Geliy"], correct: 1, explanation: "Metan issiqxona gazlaridan biri.", emoji: "🔥" },

  { id: 25, question: "Tabiatda suv tsikli qanday nomlanadi?", options: ["Bug‘lanish","Sikl","Oqim","Yugurish"], correct: 0, explanation: "Bug‘lanish — suv siklining boshlanishi.", emoji: "💧" },



  { id:26, question:"Qaysi daraxtlar eroziyani kamaytiradi?", options:["Daraxt","G‘alla","Barchasi","Hech biri"], correct:0, explanation:"Daraxtlar tuproq eroziyasini kamaytiradi.", emoji:"🌳" },

  { id:27, question:"Qaysi havoni ifloslantiruvchi moddalar asosiy omil?", options:["Ozon","CO2","To‘sig‘lar","Zavod tutuni"], correct:3, explanation:"Zavod tutuni havoni ifloslantiradi.", emoji:"🏭" },

  { id:28, question:"Qaysi turdagi chiqindi juda xavfli?", options:["Organik","Radioaktiv","Qog‘oz","Shisha"], correct:1, explanation:"Radioaktiv chiqindi eng xavfli tur.", emoji:"☢️" },

  { id:29, question:"Biologik xilma‑xillik nima?", options:["Shakl xilma‑xilligi","Tirik organizmlar xilma‑xilligi","Rang variantlari","Hech biri"], correct:1, explanation:"Biologik xilma‑xillik tirik organizmlar xilma‑xilligini bildiradi.", emoji:"🧬" },

  { id:30, question:"Qaysi joyda bioferma mumkin?", options:["Cho‘l","Botqoqlar","Shahar","Barchasi"], correct:1, explanation:"Botqoqlar tabiiy bioferma joyi bo‘lishi mumkin.", emoji:"🏞️" },

  { id: 31, question: "Qaysi hayvon suvni tozalashda yordam beradi?", options: ["Baliq","Salyangoz","Batrak","Qisqichbaqa"], correct: 3, explanation: "Qisqichbaqalar suvdagi o‘simlik va qoldiqlarni tozalashga yordam beradi.", emoji: "🦀" },

  { id: 32, question: "Qaysi daraxtlar shamol eroziyasini kamaytiradi?", options: ["Shamol daraxtlari","Qizil daraxt","Barcha daraxtlar","Hech biri"], correct: 2, explanation: "Barcha daraxtlar shamol eroziyasini kamaytiradi.", emoji: "🌳" },

  { id: 33, question: "Qaysi moddalar havo ifloslanishini oshiradi?", options: ["CO2","Metan","Zavod tutuni","Ozon"], correct: 2, explanation: "Zavod tutuni havoni ifloslantiradi.", emoji: "🏭" },

  { id: 34, question: "Qaysi energiya manbasi barqaror hisoblanadi?", options: ["Quyosh","Ko‘mir","Gaz","Neft"], correct: 0, explanation: "Quyosh energiyasi cheksiz va barqarordir.", emoji: "☀️" },

  { id: 35, question: "Qaysi chiqindi xavfli hisoblanadi?", options: ["Organik","Plastik","Radioaktiv","Shisha"], correct: 2, explanation: "Radioaktiv chiqindi juda xavfli.", emoji: "☢️" },

  { id: 36, question: "Kompost nima?", options: ["Kimyoviy modda","Organik o‘g‘it","Plastik","Shisha"], correct: 1, explanation: "Kompost organik chiqindidan tayyorlangan tabiiy o‘g‘it.", emoji: "🌱" },

  { id: 37, question: "Qaysi energiya manbasi ifloslantirmaydi?", options: ["Ko‘mir","Neft","Shamol","Gaz"], correct: 2, explanation: "Shamol energiyasi ifloslantirmaydi.", emoji: "💨" },

  { id: 38, question: "Qaysi daraxtlar suvni ushlab turadi?", options: ["Sedir","Pine","Barcha daraxtlar","Shamol daraxti"], correct: 2, explanation: "Barcha daraxtlar tuproqdagi suvni ushlab turadi.", emoji: "🌲" },

  { id: 39, question: "Qaysi hayvonlar biologik xilma-xillikni saqlashga yordam beradi?", options: ["Fil","Baliq","Barchasi","Hech biri"], correct: 2, explanation: "Barcha turlar ekologik barqarorlikka hissa qo‘shadi.", emoji: "🐾" },

  { id: 40, question: "Okeanlarni ifloslantiruvchi eng asosiy moddalar qaysi?", options: ["Plastik","Qog‘oz","Metall","Shisha"], correct: 0, explanation: "Plastik chiqindilar okeanlarni ifloslantiradi.", emoji: "🌊" },



  { id: 41, question: "Qaysi hayvonlar ekologik muvozanatni saqlaydi?", options: ["Sher","Fil","Barchasi","It"], correct: 2, explanation: "Barcha yovvoyi hayvonlar ekologik muvozanatni saqlaydi.", emoji: "🦁" },

  { id: 42, question: "Qaysi energiya manbasi quyoshga asoslangan?", options: ["Fotovoltaik","Neft","Ko‘mir","Metan"], correct: 0, explanation: "Fotovoltaik energiya quyoshdan olinadi.", emoji: "🔆" },

  { id: 43, question: "O‘simliklar nima uchun zarur?", options: ["O2 chiqaradi","CO2 chiqaradi","Hech biri","Barcha javoblar"], correct: 0, explanation: "O‘simliklar kislorod chiqaradi va hayot uchun zarur.", emoji: "🌿" },

  { id: 44, question: "Batareyalarni qayerga tashlash kerak?", options: ["Oddiy axlatga","Maxsus konteynerga","Daryo","Shahar ko‘chalari"], correct: 1, explanation: "Batareyalar maxsus konteynerga tashlanadi.", emoji: "🔋" },

  { id: 45, question: "Qaysi energiya manbasi ifloslanishni kamaytiradi?", options: ["Neft","Ko‘mir","Shamol","Gaz"], correct: 2, explanation: "Shamol energiyasi havoni ifloslantirmaydi.", emoji: "💨" },

  { id: 46, question: "Qaysi daraxtlar tuproqni barqaror qiladi?", options: ["Barcha daraxtlar","Shamol daraxti","Palma","Hech biri"], correct: 0, explanation: "Barcha daraxtlar tuproqni barqaror qiladi.", emoji: "🌳" },

  { id: 47, question: "Qaysi turdagi chiqindi organik?", options: ["Plastik","Meva qoldig‘i","Shisha","Metall"], correct: 1, explanation: "Meva qoldiqlari organik chiqindidir.", emoji: "🍌" },

  { id: 48, question: "Qaysi hayvon suvni tozalaydi?", options: ["Qisqichbaqa","Baliq","Chumchuq","Fil"], correct: 0, explanation: "Qisqichbaqa suvdagi organik qoldiqlarni tozalaydi.", emoji: "🦀" },

  { id: 49, question: "Qaysi energiya manbasi cheksiz hisoblanadi?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi cheksiz va barqarordir.", emoji: "☀️" },

  { id: 50, question: "Qaysi chiqindi suvni ifloslantiradi?", options: ["Plastik","Qog‘oz","Shisha","Metall"], correct: 0, explanation: "Plastik chiqindi suvni ifloslantiradi.", emoji: "💧" },



  // 51–100: Shu tarzda ekologik savollar, atrof‑muhit, chiqindilar, energiya, biologik xilma-xillik, hayvonlar va daraxtlar bo‘yicha davom ettiriladi

  { id: 51, question: "Qaysi hayvonlar o‘simlik urug‘larini tarqatadi?", options: ["Quyon","Chumchuq","Barchasi","Fil"], correct: 2, explanation: "Barcha turlar urug‘larni tarqatadi.", emoji: "🐿️" },

  { id: 52, question: "Qaysi energiya manbasi barqaror va ifloslanmaydi?", options: ["Shamol","Neft","Ko‘mir","Gaz"], correct: 0, explanation: "Shamol energiyasi barqaror va ifloslantirmaydi.", emoji: "💨" },

  { id: 53, question: "Qaysi gaz issiqxona effektini kuchaytiradi?", options: ["CO2","O2","Azot","Geliy"], correct: 0, explanation: "CO2 issiqxona gazidir.", emoji: "🌡️" },

  { id: 54, question: "Qaysi turdagi chiqindi zararli hisoblanadi?", options: ["Organik","Radioaktiv","Shisha","Plastik"], correct: 1, explanation: "Radioaktiv chiqindi eng xavfli tur.", emoji: "☢️" },

  { id: 55, question: "Qaysi hayvonlar suv muhitini tozalashga yordam beradi?", options: ["Qisqichbaqa","Baliq","Barchasi","Hech biri"], correct: 2, explanation: "Barcha bu hayvonlar suvni tozalashda yordam beradi.", emoji: "🦀" },

 

  // 56–100

{ id: 56, question: "Qaysi energiya manbasi suvdan olinadi?", options: ["Gidroelektr","Ko‘mir","Neft","Shamol"], correct: 0, explanation: "Gidroelektr suv oqimidan energiya ishlab chiqaradi.", emoji: "💧" },

{ id: 57, question: "Qaysi chiqindi qayta ishlash mumkin?", options: ["Shisha","Plastik","Metall","Barchasi"], correct: 3, explanation: "Shisha, plastmass va metallni qayta ishlash mumkin.", emoji: "♻️" },

{ id: 58, question: "Qaysi hayvonlar o‘simliklarni changlatadi?", options: ["Arilar","Itlar","Mushuklar","Baliqlar"], correct: 0, explanation: "Arilar o‘simliklarni changlatib, mevalar hosil bo‘lishiga yordam beradi.", emoji: "🐝" },

{ id: 59, question: "Qaysi daraxtlar havo sifatini yaxshilaydi?", options: ["Barcha daraxtlar","Palma","Sedir","Shamol daraxti"], correct: 0, explanation: "Barcha daraxtlar havodagi kislorod miqdorini oshiradi.", emoji: "🌳" },

{ id: 60, question: "Qaysi energiya manbasi barqaror va ekologik toza?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi barqaror va ifloslantirmaydi.", emoji: "☀️" },

{ id: 61, question: "Qaysi chiqindi suvni ifloslantiradi?", options: ["Plastik","Meva qoldiqlari","Shisha","Barcha chiqindilar"], correct: 0, explanation: "Plastik chiqindilar suv muhitini ifloslantiradi.", emoji: "💧" },

{ id: 62, question: "Qaysi hayvonlar biologik xilma-xillikni oshiradi?", options: ["Fil","Quyon","Barchasi","Mushuk"], correct: 2, explanation: "Barcha hayvonlar biologik xilma-xillikka hissa qo‘shadi.", emoji: "🐾" },

{ id: 63, question: "Qaysi energiya manbasi cheksiz?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi cheksiz va barqarordir.", emoji: "☀️" },

{ id: 64, question: "Qaysi chiqindi xavfli hisoblanadi?", options: ["Radioaktiv","Plastik","Meva qoldiqlari","Qog‘oz"], correct: 0, explanation: "Radioaktiv chiqindi juda xavfli.", emoji: "☢️" },

{ id: 65, question: "Qaysi daraxtlar tuproq eroziyasini kamaytiradi?", options: ["Barcha daraxtlar","Palma","Shamol daraxti","Hech biri"], correct: 0, explanation: "Barcha daraxtlar tuproqni barqaror qiladi.", emoji: "🌳" },

{ id: 66, question: "Qaysi chiqindi organik hisoblanadi?", options: ["Meva qoldiqlari","Plastik","Shisha","Metall"], correct: 0, explanation: "Meva qoldiqlari organik chiqindidir.", emoji: "🍎" },

{ id: 67, question: "Qaysi hayvonlar suv ekotizimini saqlashga yordam beradi?", options: ["Qisqichbaqa","Baliq","Barchasi","Hech biri"], correct: 2, explanation: "Barcha hayvonlar suv ekotizimini barqaror saqlashga yordam beradi.", emoji: "🦀" },

{ id: 68, question: "Qaysi energiya manbasi ifloslantirmaydi?", options: ["Shamol","Neft","Ko‘mir","Gaz"], correct: 0, explanation: "Shamol energiyasi havoni ifloslantirmaydi.", emoji: "💨" },

{ id: 69, question: "Qaysi o‘simliklar kislorod beradi?", options: ["Barcha o‘simliklar","Palma","Sedir","Shamol daraxti"], correct: 0, explanation: "Barcha o‘simliklar fotosintez orqali kislorod chiqaradi.", emoji: "🌿" },

{ id: 70, question: "Qaysi chiqindi maxsus tashlanadi?", options: ["Batareya","Meva qoldiqlari","Shisha","Qog‘oz"], correct: 0, explanation: "Batareyalar zararli moddalarni o‘z ichiga oladi, maxsus konteynerga tashlanadi.", emoji: "🔋" },

{ id: 71, question: "Qaysi hayvonlar o‘simlik urug‘larini tarqatadi?", options: ["Quyon","Chumchuq","Barchasi","Fil"], correct: 2, explanation: "Barcha turlar urug‘larni tarqatadi.", emoji: "🐿️" },

{ id: 72, question: "Qaysi energiya manbasi suvni ishlatadi?", options: ["Gidroelektr","Ko‘mir","Neft","Shamol"], correct: 0, explanation: "Gidroelektr suv oqimidan energiya hosil qiladi.", emoji: "💧" },

{ id: 73, question: "Qaysi chiqindi qayta ishlash mumkin?", options: ["Shisha","Plastik","Metall","Barchasi"], correct: 3, explanation: "Barcha chiqindilar qayta ishlanishi mumkin.", emoji: "♻️" },

{ id: 74, question: "Qaysi daraxtlar havo sifatini yaxshilaydi?", options: ["Barcha daraxtlar","Palma","Sedir","Shamol daraxti"], correct: 0, explanation: "Barcha daraxtlar havodagi kislorod miqdorini oshiradi.", emoji: "🌳" },

{ id: 75, question: "Qaysi energiya manbasi barqaror va ekologik?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi barqaror va ifloslantirmaydi.", emoji: "☀️" },

{ id: 76, question: "Qaysi chiqindi suvni ifloslantiradi?", options: ["Plastik","Meva qoldiqlari","Shisha","Barcha chiqindilar"], correct: 0, explanation: "Plastik chiqindi suv muhitini ifloslantiradi.", emoji: "💧" },

{ id: 77, question: "Qaysi hayvonlar biologik xilma-xillikni oshiradi?", options: ["Fil","Quyon","Barchasi","Mushuk"], correct: 2, explanation: "Barcha hayvonlar biologik xilma-xillikka hissa qo‘shadi.", emoji: "🐾" },

{ id: 78, question: "Qaysi energiya manbasi cheksiz?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi cheksiz va barqarordir.", emoji: "☀️" },

{ id: 79, question: "Qaysi chiqindi xavfli hisoblanadi?", options: ["Radioaktiv","Plastik","Meva qoldiqlari","Qog‘oz"], correct: 0, explanation: "Radioaktiv chiqindi eng xavfli tur.", emoji: "☢️" },

{ id: 80, question: "Qaysi daraxtlar tuproq eroziyasini kamaytiradi?", options: ["Barcha daraxtlar","Palma","Shamol daraxti","Hech biri"], correct: 0, explanation: "Barcha daraxtlar tuproqni barqaror qiladi.", emoji: "🌳" },

{ id: 81, question: "Qaysi chiqindi organik hisoblanadi?", options: ["Meva qoldiqlari","Plastik","Shisha","Metall"], correct: 0, explanation: "Meva qoldiqlari organik chiqindidir.", emoji: "🍌" },

{ id: 82, question: "Qaysi hayvonlar suv ekotizimini saqlashga yordam beradi?", options: ["Qisqichbaqa","Baliq","Barchasi","Hech biri"], correct: 2, explanation: "Barcha hayvonlar suv ekotizimini barqaror saqlashga yordam beradi.", emoji: "🦀" },

{ id: 83, question: "Qaysi energiya manbasi ifloslantirmaydi?", options: ["Shamol","Neft","Ko‘mir","Gaz"], correct: 0, explanation: "Shamol energiyasi havoni ifloslantirmaydi.", emoji: "💨" },

{ id: 84, question: "Qaysi o‘simliklar kislorod beradi?", options: ["Barcha o‘simliklar","Palma","Sedir","Shamol daraxti"], correct: 0, explanation: "Barcha o‘simliklar fotosintez orqali kislorod chiqaradi.", emoji: "🌿" },

{ id: 85, question: "Qaysi chiqindi maxsus tashlanadi?", options: ["Batareya","Meva qoldiqlari","Shisha","Qog‘oz"], correct: 0, explanation: "Batareyalar zararli moddalarni o‘z ichiga oladi, maxsus konteynerga tashlanadi.", emoji: "🔋" },

{ id: 86, question: "Qaysi hayvonlar o‘simlik urug‘larini tarqatadi?", options: ["Quyon","Chumchuq","Barchasi","Fil"], correct: 2, explanation: "Barcha turlar urug‘larni tarqatadi.", emoji: "🐿️" },

{ id: 87, question: "Qaysi energiya manbasi suvni ishlatadi?", options: ["Gidroelektr","Ko‘mir","Neft","Shamol"], correct: 0, explanation: "Gidroelektr suv oqimidan energiya hosil qiladi.", emoji: "💧" },

{ id: 88, question: "Qaysi chiqindi qayta ishlash mumkin?", options: ["Shisha","Plastik","Metall","Barchasi"], correct: 3, explanation: "Barcha chiqindilar qayta ishlanishi mumkin.", emoji: "♻️" },

{ id: 89, question: "Qaysi daraxtlar havo sifatini yaxshilaydi?", options: ["Barcha daraxtlar","Palma","Sedir","Shamol daraxti"], correct: 0, explanation: "Barcha daraxtlar havodagi kislorod miqdorini oshiradi.", emoji: "🌳" },

{ id: 90, question: "Qaysi energiya manbasi barqaror va ekologik?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi barqaror va ifloslantirmaydi.", emoji: "☀️" },

{ id: 91, question: "Qaysi chiqindi suvni ifloslantiradi?", options: ["Plastik","Meva qoldiqlari","Shisha","Barcha chiqindilar"], correct: 0, explanation: "Plastik chiqindi suv muhitini ifloslantiradi.", emoji: "💧" },

{ id: 92, question: "Qaysi hayvonlar biologik xilma-xillikni oshiradi?", options: ["Fil","Quyon","Barchasi","Mushuk"], correct: 2, explanation: "Barcha hayvonlar biologik xilma-xillikka hissa qo‘shadi.", emoji: "🐾" },

{ id: 93, question: "Qaysi energiya manbasi cheksiz?", options: ["Quyosh","Neft","Gaz","Ko‘mir"], correct: 0, explanation: "Quyosh energiyasi cheksiz va barqarordir.", emoji: "☀️" },

{ id: 94, question: "Qaysi chiqindi xavfli hisoblanadi?", options: ["Radioaktiv","Plastik","Meva qoldiqlari","Qog‘oz"], correct: 0, explanation: "Radioaktiv chiqindi eng xavfli tur.", emoji: "☢️" },

{ id: 95, question: "Qaysi daraxtlar tuproq eroziyasini kamaytiradi?", options: ["Barcha daraxtlar","Palma","Shamol daraxti","Hech biri"], correct: 0, explanation: "Barcha daraxtlar tuproqni barqaror qiladi.", emoji: "🌳" },

{ id: 96, question: "Qaysi chiqindi organik hisoblanadi?", options: ["Meva qoldiqlari","Plastik","Shisha","Metall"], correct: 0, explanation: "Meva qoldiqlari organik chiqindidir.", emoji: "🍌" },

{ id: 97, question: "Qaysi hayvonlar suv ekotizimini saqlashga yordam beradi?", options: ["Qisqichbaqa","Baliq","Barchasi","Hech biri"], correct: 2, explanation: "Barcha hayvonlar suv ekotizimini barqaror saqlashga yordam beradi.", emoji: "🦀" },

{ id: 98, question: "Qaysi energiya manbasi ifloslantirmaydi?", options: ["Shamol","Neft","Ko‘mir","Gaz"], correct: 0, explanation: "Shamol energiyasi havoni ifloslantirmaydi.", emoji: "💨" },

{ id: 99, question: "Qaysi o‘simliklar kislorod beradi?", options: ["Barcha o‘simliklar","Palma","Sedir","Shamol daraxti"], correct: 0, explanation: "Barcha o‘simliklar fotosintez orqali kislorod chiqaradi.", emoji: "🌿" },

{ id: 100, question: "Plastikni qayta ishlash nima uchun muhim?", options: ["Atrof-muhitni asrash","Pul topish","Zavod ishlashini oshirish","Hech biri"], correct: 0, explanation: "Plastikni qayta ishlash atrof-muhitni asrashga yordam beradi.", emoji: "♻️" },



];
const QuizGamePage = () => {
  const [currentLevel, setCurrentLevel] = useState(0); // 0 dan 9 gacha (10 ta level)
  const [currentQuestionInLevel, setCurrentQuestionInLevel] = useState(0); // 0 dan 9 gacha
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctInLevel, setCorrectInLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  // Savollarni 10 talik guruhlarga bo'lish
  const levels = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < allQuestions.length; i += 10) {
      chunks.push(allQuestions.slice(i, i + 10));
    }
    return chunks;
  }, []);

  const currentQuestion = levels[currentLevel][currentQuestionInLevel];

  const handleAnswer = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    setShowExplanation(true);

    if (index === currentQuestion.correct) {
      setScore(prev => prev + 1);
      setCorrectInLevel(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionInLevel < 9) {
      // Level ichidagi keyingi savol
      setCurrentQuestionInLevel(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Level tugadi
      if (correctInLevel >= 7) {
        if (!completedLevels.includes(currentLevel)) {
          setCompletedLevels([...completedLevels, currentLevel]);
        }
        alert("Tabriklayman! Bosqichdan o'tdingiz.");
      } else {
        alert("Afsus, keyingi bosqich uchun kamida 7 ta to'g'ri javob kerak.");
      }
      // Level natijalari ko'rsatish mantiqini shu yerga qo'shish mumkin
    }
  };

  const startLevel = (levelIndex: number) => {
    if (levelIndex === 0 || completedLevels.includes(levelIndex - 1)) {
      setCurrentLevel(levelIndex);
      setCurrentQuestionInLevel(0);
      setCorrectInLevel(0);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background to-muted/50 py-8">
        <div className="eco-container">
          <Link to="/games" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> Orqaga
          </Link>

          {/* Bosqichlar paneli (Levels Map) */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {levels.map((_, idx) => (
              <button
                key={idx}
                onClick={() => startLevel(idx)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all ${
                  currentLevel === idx ? "ring-2 ring-primary ring-offset-2 bg-primary text-white" : 
                  completedLevels.includes(idx) ? "bg-green-500 text-white" : 
                  (idx > 0 && !completedLevels.includes(idx - 1)) ? "bg-muted text-muted-foreground cursor-not-allowed" : "bg-white border-2 border-primary/20"
                }`}
              >
                {idx > 0 && !completedLevels.includes(idx - 1) && !completedLevels.includes(idx) ? <Lock className="w-4 h-4" /> : idx + 1}
              </button>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Progress Bar */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Bosqich {currentLevel + 1}: Savol {currentQuestionInLevel + 1}/10</span>
              <span className="text-sm font-bold text-primary">To'g'ri: {correctInLevel}/7 🎯</span>
            </div>
            <div className="h-3 bg-muted rounded-full mb-8 overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: `${(currentQuestionInLevel + 1) * 10}%` }}
              />
            </div>

            {/* Savol Kartasi */}
            <div className="bg-card rounded-3xl shadow-xl overflow-hidden border-2 border-primary/10">
              <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
                <span className="text-7xl mb-4 block animate-bounce">{currentQuestion.emoji}</span>
                <h2 className="text-2xl font-bold">{currentQuestion.question}</h2>
              </div>

              <div className="p-6 grid gap-3">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    disabled={showExplanation}
                    onClick={() => handleAnswer(index)}
                    className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                      showExplanation 
                        ? index === currentQuestion.correct 
                          ? "bg-green-100 border-green-500 text-green-800" 
                          : index === selectedAnswer ? "bg-red-100 border-red-500 text-red-800" : "opacity-50"
                        : "hover:border-primary hover:bg-primary/5 border-transparent bg-muted/30"
                    }`}
                  >
                    <span className="inline-block w-8 h-8 mr-3 rounded-lg bg-white text-center leading-8 shadow-sm">{index + 1}</span>
                    {option}
                  </button>
                ))}
              </div>

              {showExplanation && (
                <div className="p-6 bg-muted/20">
                  <p className="text-sm mb-4 italic text-muted-foreground">💡 {currentQuestion.explanation}</p>
                  <Button onClick={handleNext} className="w-full py-6 text-lg rounded-xl">
                    {currentQuestionInLevel < 9 ? "Keyingi savol" : "Bosqichni yakunlash"} <ArrowRight className="ml-2" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default QuizGamePage;