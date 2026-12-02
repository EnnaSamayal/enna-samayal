/* Enna Samayal — script.js (Version 7: recipe pictures on every dish) */
(() => {
  "use strict";

  const form = document.querySelector(".chat-form");
  const input = form?.querySelector("input");
  const content = document.querySelector(".welcome-content");

  if (!form || !input || !content) {
    console.error("Enna Samayal: Check that .chat-form and .welcome-content exist in your HTML.");
    return;
  }

  // Every ingredient the site can recognise, with English, Tamil and Tanglish names.
  const aliases = {
    rice:["rice","raw rice","ponni","sona masoori","basmati","arisi","chawal"],
    tomato:["tomato","tomatoes","thakkali","tamatar"],
    onion:["onion","onions","vengayam","shallot","shallots","small onion","small onions","sambar onion","sambar onions","pyaz","pyaaz"],
    potato:["potato","potatoes","urulai kizhangu","urulaikizhangu","urulai","aloo","alu"],
    carrot:["carrot","carrots","gajar"],
    beans:["green beans","beans"],
    peas:["green peas","peas","pattani","pachai pattani","matar"],
    spinach:["spinach","palak","keerai"],
    egg:["egg","eggs","muttai","anda"],
    chicken:["chicken","kozhi"],
    coconut:["coconut","grated coconut","thengai"],
    lentils:["lentil","lentils","dal","dhal","daal","paruppu"],
    toor_dal:["toor dal","tur dal","toor dhal","thuvaram paruppu","arhar dal","pigeon peas"],
    moong_dal:["moong dal","mung dal","moong dhal","pasi paruppu"],
    urad_dal:["urad dal","urad dhal","ulundu","ulundhu","ulutham paruppu"],
    chana_dal:["chana dal","kadalai paruppu","bengal gram"],
    chickpeas:["chickpea","chickpeas","chana","chole","kondai kadalai"],
    dosa_batter:["dosa batter","idli batter","batter","dosa mix"],
    bread:["bread"],
    lemon:["lemon","lemons","lime","limes","elumichai","nimbu"],
    garlic:["garlic","poondu","lehsun"],
    ginger:["ginger","inji","adrak"],
    capsicum:["capsicum","bell pepper","bell peppers","green pepper"],
    cauliflower:["cauliflower","gobi"],
    aubergine:["aubergine","brinjal","eggplant","baingan","kathirikai","kathirikkai"],
    okra:["okra","lady's finger","ladies finger","vendakkai","bhindi"],
    fish:["fish","meen"],
    paneer:["paneer"],
    oats:["oats","oatmeal"],
    green_chilli:["green chilli","green chillies","green chili","green chilies","pachai milagai","hari mirch","chilli","chillies","chili","chilies"],
    red_chilli:["dry red chilli","dried red chilli","dry red chillies","dried red chillies","red chilli","red chillies","vara milagai","varamilagai"],
    chilli_powder:["chilli powder","chili powder","red chilli powder","milagai thool","kashmiri chilli powder"],
    coriander:["fresh coriander","coriander leaves","coriander","kothamalli","dhaniya","cilantro"],
    mint:["mint leaves","fresh mint","mint","pudina"],
    curry_leaves:["curry leaves","curry leaf","karuveppilai","kariveppilai"],
    cumin:["cumin seeds","cumin","jeera","seeragam","jeeragam"],
    mustard_seeds:["mustard seeds","mustard","kadugu"],
    coriander_powder:["coriander powder","dhania powder","malli thool"],
    turmeric:["turmeric powder","turmeric","manjal","haldi"],
    garam_masala:["garam masala"],
    oil:["cooking oil","vegetable oil","sunflower oil","coconut oil","gingelly oil","sesame oil","mustard oil","nallennai","oil"],
    salt:["salt","uppu","namak"],
    tamarind:["tamarind","puli"],
    sambar_powder:["sambar powder","sambar podi"],
    rasam_powder:["rasam powder","rasam podi"],
    curd:["curd","yogurt","yoghurt","thayir","dahi"],
    milk:["milk"],
    black_pepper:["black pepper","pepper","milagu","peppercorns"],
    rava:["rava","sooji","semolina","rawa"],
    jaggery:["jaggery","vellam"],
    drumstick:["drumstick","drumsticks","murungakkai"],
    pumpkin:["pumpkin","poosanikai"],
    raw_banana:["raw banana","raw bananas","green banana","plantain","vazhakkai"],
    cabbage:["cabbage"],
    beetroot:["beetroot","beet"],
    asafoetida:["asafoetida","hing","perungayam"],
    fenugreek:["fenugreek","methi","vendhayam"],
    peanuts:["peanut","peanuts","groundnut","groundnuts","verkadalai"],
    poha:["poha","aval","flattened rice"],
    vermicelli:["vermicelli","semiya"],
    gram_flour:["gram flour","besan","kadalai maavu"],
    wheat_flour:["wheat flour","atta","chapati flour"],
    ghee:["ghee","nei"],
    cashews:["cashew","cashews","cashew nuts","mundhiri"],
    rajma:["rajma","rajmah","kidney beans","kidney bean"]
  };

  // If someone types a specific dal, the general "lentils / dal" also counts.
  const implies = {
    toor_dal:["lentils"],
    moong_dal:["lentils"],
    chana_dal:["lentils"]
  };

  // All words, longest first, so "coriander powder" is read before "coriander".
  const phraseList = Object.entries(aliases)
    .flatMap(([key, words]) => words.map(word => ({ key, word })))
    .sort((a, b) => b.word.length - a.word.length);

  // A dish can be suggested when at least one main ingredient matches.
  const dishes = [
    {name:"Tomato Thokku",region:"Tamil Nadu",group:"South India",main:["tomato","onion"],extras:["green_chilli","garlic","oil","salt"],time:"25 minutes",description:"A tangy tomato accompaniment for rice or dosa.",ingredients:["2 tomatoes, chopped","1 small onion, chopped","2 garlic cloves (optional)","1 green chilli (optional)","1½ tbsp oil","Salt to taste"],steps:["Heat oil in a pan over medium heat.","Add onion and cook until softened.","Add garlic and chilli if using.","Add tomatoes and salt; cook until thick.","Taste and serve with rice, dosa or idli."]},
    {name:"Tomato Rice",region:"South Indian",group:"South India",main:["rice","tomato","onion"],extras:["green_chilli","garlic","ginger","curry_leaves","mustard_seeds","oil","salt"],time:"25 minutes",description:"Tangy South Indian tomato rice.",ingredients:["150 g rice","2 tomatoes, chopped","1 small onion, sliced","1 green chilli (optional)","1 garlic clove (optional)","Mustard seeds and curry leaves (optional)","1 tbsp oil","Salt to taste"],steps:["Cook rice according to its packet and let it cool slightly.","Heat oil; add mustard seeds and curry leaves if available.","Add onion and cook until soft; add garlic and chilli if using.","Add tomatoes and salt; cook into a thick sauce.","Mix in cooked rice and heat through."]},
    {name:"Potato Masala",region:"South Indian",group:"South India",main:["potato","onion"],extras:["green_chilli","ginger","turmeric","mustard_seeds","curry_leaves","oil","salt"],time:"25 minutes",description:"Soft potatoes cooked with onion and spices.",ingredients:["2 potatoes, diced","1 onion, sliced","1 green chilli (optional)","1 tsp ginger (optional)","¼ tsp turmeric","1 tbsp oil","Salt to taste"],steps:["Boil potatoes until tender and drain.","Heat oil in a pan and cook onion until soft.","Add chilli, ginger and turmeric if using.","Add potatoes and salt; gently mix.","Cook for 2–3 minutes and serve."]},
    {name:"Potato Roast",region:"Tamil Nadu",group:"South India",main:["potato"],extras:["green_chilli","garlic","turmeric","cumin","oil","salt"],time:"30 minutes",description:"A crispy, spiced potato side dish.",ingredients:["3 potatoes, diced","1½ tbsp oil","½ tsp cumin (optional)","2 garlic cloves (optional)","¼ tsp turmeric","Salt and chilli to taste"],steps:["Boil or microwave potatoes until just tender; drain well.","Heat oil and add cumin and garlic if using.","Add potatoes, turmeric and salt.","Cook over medium heat, turning occasionally, until golden.","Adjust seasoning and serve."]},
    {name:"Tomato Rasam",region:"Tamil Nadu",group:"South India",main:["tomato"],extras:["garlic","ginger","green_chilli","cumin","coriander","salt"],time:"20 minutes",description:"A comforting, tangy South Indian soup.",ingredients:["2 tomatoes, chopped","2 garlic cloves (optional)","½ tsp cumin (optional)","500 ml water","Coriander (optional)","Salt to taste"],steps:["Put tomatoes, garlic, cumin and water in a saucepan.","Bring to a boil and simmer until tomatoes soften.","Lightly mash the tomatoes.","Season with salt and simmer for 2–3 minutes.","Add coriander if available and serve hot."]},
    {name:"Vegetable Rice",region:"Pan-Indian",group:"Across India",main:["rice","carrot","peas","onion"],extras:["green_chilli","ginger","garlic","cumin","oil","salt"],time:"25 minutes",description:"Rice cooked with vegetables and spices.",ingredients:["150 g rice","1 carrot, diced","75 g peas","1 small onion, sliced","1 tbsp oil","Cumin or ginger (optional)","Salt to taste"],steps:["Heat oil in a saucepan and cook onion until softened.","Add carrot, peas and optional spices; stir briefly.","Add rinsed rice, salt and the water recommended for your rice.","Bring to a boil, cover and cook on low until tender.","Rest for 5 minutes, fluff and serve."]},
    {name:"Egg Fried Rice",region:"Indian-style",group:"Across India",main:["rice","egg","onion"],extras:["garlic","ginger","green_chilli","oil","salt"],time:"15 minutes",description:"A quick meal using cooked rice and eggs.",ingredients:["300 g cooked, chilled rice","2 eggs","1 small onion, chopped","1 garlic clove (optional)","1 tbsp oil","Salt and pepper"],steps:["Use rice cooled promptly and refrigerated; break up clumps.","Scramble eggs in half the oil until fully cooked; set aside.","Cook onion and optional garlic in remaining oil.","Add rice and stir-fry until steaming hot throughout.","Return egg to the pan, season and mix."]},
    {name:"Chicken Tomato Curry",region:"Indian-style",group:"Across India",main:["chicken","tomato","onion"],extras:["garlic","ginger","green_chilli","coriander","turmeric","garam_masala","salt"],time:"40 minutes",description:"Homestyle chicken curry with tomato gravy.",ingredients:["300 g chicken pieces","2 tomatoes, chopped","1 onion, chopped","2 garlic cloves","1 tsp ginger","½ tsp turmeric","1 tsp garam masala (optional)","150 ml water","Oil and salt"],steps:["Cook onion in a little oil until soft.","Add garlic and ginger and stir briefly.","Add tomatoes, spices and salt; cook until softened.","Add chicken and water; cover and simmer, stirring occasionally.","Cook until chicken reaches 75°C internally and serve."]},
    {name:"Chana Masala",region:"Punjabi",group:"North India",main:["chickpeas","tomato","onion"],extras:["garlic","ginger","green_chilli","coriander","cumin","garam_masala","salt"],time:"30 minutes",description:"Chickpeas in a spiced tomato sauce.",ingredients:["1 can chickpeas, drained","2 tomatoes, chopped","1 onion, chopped","2 garlic cloves","1 tsp ginger","1 tsp garam masala (optional)","Oil, water and salt"],steps:["Cook onion in oil until soft.","Add garlic and ginger; stir briefly.","Add tomatoes, spices and salt; cook until thick.","Add chickpeas and a splash of water; simmer 12–15 minutes.","Mash a few chickpeas to thicken, then serve."]},
    {name:"Spinach Dal",region:"Pan-Indian",group:"Across India",main:["spinach","lentils","onion"],extras:["garlic","ginger","green_chilli","cumin","turmeric","salt"],time:"30 minutes",description:"Lentils cooked with spinach.",ingredients:["150 g lentils","100–150 g spinach","1 onion, chopped","2 garlic cloves","¼ tsp turmeric","600 ml water","Oil and salt"],steps:["Rinse lentils and simmer with water and turmeric until soft.","Cook onion in a separate pan with a little oil.","Add garlic and optional cumin; stir briefly.","Add spinach and cook until wilted.","Mix into lentils, season and simmer for 3–5 minutes."]},
    {name:"Carrot and Beans Poriyal",region:"Tamil Nadu",group:"South India",main:["carrot","beans"],extras:["coconut","green_chilli","mustard_seeds","curry_leaves","oil","salt"],time:"20 minutes",description:"A colourful South Indian vegetable side.",ingredients:["1 carrot, diced","150 g green beans, chopped","1 tbsp oil","Mustard seeds and curry leaves (optional)","2 tbsp grated coconut (optional)","Salt and a little water"],steps:["Heat oil and add mustard seeds if available.","Add carrot, beans, salt and a splash of water.","Cover and cook 7–10 minutes until tender.","Remove lid and evaporate excess water.","Stir in coconut if using and serve."]},
    {name:"Capsicum Potato Fry",region:"Indian-style",group:"Across India",main:["capsicum","potato"],extras:["green_chilli","garlic","cumin","oil","salt"],time:"25 minutes",description:"Pan-fried capsicum and potato.",ingredients:["2 potatoes, diced","1 capsicum, chopped","1 tbsp oil","½ tsp cumin (optional)","Garlic (optional)","Salt and chilli to taste"],steps:["Boil or microwave potatoes until just tender; drain.","Heat oil and add cumin or garlic if using.","Add potatoes and cook for 5 minutes.","Add capsicum, salt and chilli to taste.","Cook until capsicum is tender but still holds its shape."]},
    {name:"Brinjal Curry",region:"South Indian",group:"South India",main:["aubergine","tomato","onion"],extras:["garlic","green_chilli","coriander","cumin","turmeric","oil","salt"],time:"30 minutes",description:"Brinjal cooked in a savoury tomato gravy.",ingredients:["1 aubergine, diced","2 tomatoes, chopped","1 onion, chopped","2 garlic cloves","¼ tsp turmeric","150 ml water","Oil and salt"],steps:["Cook onion in oil until softened.","Add garlic and stir briefly.","Add tomatoes, turmeric and salt; cook until soft.","Add aubergine and water; cover and simmer 12–15 minutes.","Cook until aubergine is tender and serve."]},
    {name:"Okra Poriyal",region:"Tamil Nadu",group:"South India",main:["okra","onion"],extras:["green_chilli","curry_leaves","mustard_seeds","oil","salt"],time:"20 minutes",description:"A simple South Indian okra stir-fry.",ingredients:["250 g okra, washed, dried and chopped","1 onion, sliced","1 tbsp oil","Mustard seeds and curry leaves (optional)","Salt and chilli to taste"],steps:["Ensure okra is dry before chopping.","Heat oil and add mustard seeds if using.","Add onion and chilli; cook briefly.","Add okra and cook uncovered for 8–12 minutes, stirring occasionally.","Season near the end and serve."]},
    {name:"Paneer Tomato Curry",region:"North Indian",group:"North India",main:["paneer","tomato","onion"],extras:["garlic","ginger","green_chilli","coriander","garam_masala","salt"],time:"30 minutes",description:"Paneer in a gently spiced tomato gravy.",ingredients:["200 g paneer, cubed","2 tomatoes, chopped","1 onion, chopped","2 garlic cloves","1 tsp ginger","Garam masala (optional)","Oil, water and salt"],steps:["Cook onion in oil until soft.","Add garlic and ginger; stir briefly.","Add tomatoes, seasoning and salt; cook until broken down.","Add a little water and simmer to make a sauce.","Add paneer and simmer gently for 4–5 minutes."]},
    {name:"Coconut Chutney",region:"South Indian",group:"South India",main:["coconut"],extras:["green_chilli","ginger","salt","mustard_seeds","curry_leaves","oil"],time:"10 minutes",description:"A classic accompaniment for idli and dosa.",ingredients:["100 g grated coconut","1 green chilli (optional)","1 tsp ginger (optional)","Water as needed","Salt","Mustard seeds and curry leaves (optional)"],steps:["Blend coconut, chilli, ginger, salt and water until smooth or textured.","Add water gradually to reach your preferred consistency.","For optional tempering, heat a little oil.","Add mustard seeds and curry leaves; allow seeds to pop.","Pour over chutney and serve fresh."]},
    {name:"Lemon Rice",region:"South Indian",group:"South India",main:["rice","lemon"],extras:["green_chilli","mustard_seeds","curry_leaves","turmeric","oil","salt"],time:"15 minutes",description:"Zesty rice with South Indian flavours.",ingredients:["300 g cooked rice","Juice of 1 lemon","1 tbsp oil","Mustard seeds and curry leaves (optional)","¼ tsp turmeric","Salt and chilli to taste"],steps:["Cook rice and let it cool slightly.","Heat oil; add mustard seeds and curry leaves if using.","Add chilli and turmeric and stir briefly.","Add rice and salt; mix gently until hot.","Turn off heat, add lemon juice, mix and serve."]},
    {name:"Vegetable Kurma",region:"Tamil Nadu",group:"South India",main:["carrot","peas","potato","onion"],extras:["coconut","ginger","garlic","green_chilli","mint","coriander","salt"],time:"35 minutes",description:"Mixed vegetables in coconut gravy.",ingredients:["1 carrot, diced","1 potato, diced","75 g peas","1 onion, chopped","50 g grated coconut","1 garlic clove","1 tsp ginger","350 ml water","Oil and salt"],steps:["Blend coconut, garlic, ginger and a little water into a paste.","Cook onion in oil until soft.","Add vegetables and stir for 2 minutes.","Add paste, water and salt.","Cover and simmer until vegetables are tender; adjust thickness and serve."]},
    {name:"Dosa",region:"South Indian",group:"South India",main:["dosa_batter"],extras:["oil"],time:"15 minutes",description:"Crispy dosa made from ready batter.",ingredients:["250–300 ml dosa batter","1–2 tsp oil","Water if needed"],steps:["Stir batter; thin with a little water if necessary.","Heat a flat pan over medium-high heat.","Pour in a ladle of batter and spread into a thin circle.","Drizzle oil around the edges and cook until golden underneath.","Flip briefly if desired, fold and serve."]},
    {name:"Bread Omelette",region:"Indian street style",group:"Across India",main:["bread","egg","onion"],extras:["green_chilli","coriander","oil","salt"],time:"10 minutes",description:"A quick egg and bread meal.",ingredients:["2 eggs","2 slices bread","¼ onion, finely chopped","Coriander or chilli (optional)","1 tsp oil","Salt and pepper"],steps:["Beat eggs with onion, optional coriander or chilli, salt and pepper.","Heat oil in a non-stick pan.","Pour in egg mixture and spread evenly.","Place bread on the wet egg, then carefully flip.","Cook until egg is fully set and serve."]},
    {name:"Oats Porridge",region:"Indian-style",group:"Across India",main:["oats"],extras:[],time:"10 minutes",description:"A simple, quick breakfast.",ingredients:["80 g oats","400 ml milk or water","Pinch of salt (optional)","Fruit or cinnamon (optional)"],steps:["Place oats and milk or water in a saucepan.","Bring to a gentle simmer, stirring regularly.","Cook for 4–6 minutes until creamy.","Add a pinch of salt if desired.","Serve with preferred toppings."]},
    {name:"Fish Tomato Curry",region:"Indian-style",group:"Across India",main:["fish","tomato","onion"],extras:["garlic","ginger","green_chilli","coriander","turmeric","salt"],time:"30 minutes",description:"Fish simmered in tangy tomato gravy.",ingredients:["300 g boneless fish pieces","2 tomatoes, chopped","1 onion, chopped","2 garlic cloves","1 tsp ginger","¼ tsp turmeric","150 ml water","Oil and salt"],steps:["Cook onion in oil until softened.","Add garlic and ginger and stir briefly.","Add tomatoes, turmeric and salt; cook into a sauce.","Add water and simmer for 5 minutes.","Add fish and simmer gently until opaque and flakes easily."]},
    {name:"Cauliflower Poriyal",region:"Tamil Nadu",group:"South India",main:["cauliflower","onion"],extras:["green_chilli","curry_leaves","mustard_seeds","turmeric","oil","salt"],time:"20 minutes",description:"A lightly spiced cauliflower stir-fry.",ingredients:["300 g cauliflower florets","1 onion, sliced","1 tbsp oil","Mustard seeds and curry leaves (optional)","¼ tsp turmeric","Salt and a little water"],steps:["Wash cauliflower and cut into small florets.","Heat oil; add mustard seeds and curry leaves if using.","Add onion and cook until soft.","Add cauliflower, turmeric, salt and a splash of water.","Cover and cook 7–10 minutes until tender; uncover to evaporate excess water."]},
    {name:"Sambar",region:"Tamil Nadu",group:"South India",main:["lentils","onion","sambar_powder"],extras:["tomato","tamarind","drumstick","carrot","pumpkin","curry_leaves","mustard_seeds","red_chilli","turmeric","asafoetida","coriander","oil","salt"],time:"45 minutes",description:"The classic Tamil lentil and vegetable stew, perfect with rice, idli or dosa.",ingredients:["60 g toor dal, rinsed","1 onion or 6–8 small onions, chopped","1 tomato, chopped (optional)","Mixed vegetables such as carrot, drumstick or pumpkin (optional)","Gooseberry-sized ball of tamarind (optional)","1–1½ tbsp sambar powder","¼ tsp turmeric","Mustard seeds, curry leaves, dried red chilli and a pinch of asafoetida for tempering (optional)","1 tbsp oil","Salt to taste"],steps:["Cook the dal with turmeric and about 300 ml water until completely soft, then mash it. A pressure cooker takes 3–4 whistles; a pan takes 30–40 minutes.","Soak the tamarind in warm water for 10 minutes, squeeze out the pulp and discard the fibres. If you have no tamarind, use an extra tomato for tang.","In another pan, cook the onion, tomato and vegetables in the tamarind water with salt until tender, about 10–12 minutes.","Add the sambar powder and the mashed dal; add water if too thick and simmer for 8–10 minutes.","Heat oil, pop mustard seeds, add the chilli, curry leaves and asafoetida, pour over the sambar and serve."]},
    {name:"Idli",region:"South Indian",group:"South India",main:["dosa_batter"],extras:["oil"],time:"20 minutes",description:"Soft steamed rice and lentil cakes made from ready batter.",ingredients:["250–300 ml idli batter","A little oil for greasing the moulds","Water for the steamer"],steps:["Stir the batter gently; do not whisk out the air.","Grease the idli moulds lightly with oil.","Fill each mould about three-quarters full.","Steam over boiling water, covered, for 10–12 minutes until a toothpick comes out clean.","Rest for 2 minutes, loosen with a wet spoon and serve with chutney or sambar."]},
    {name:"Curd Rice (Thayir Sadam)",region:"Tamil Nadu",group:"South India",main:["rice","curd"],extras:["milk","green_chilli","ginger","mustard_seeds","curry_leaves","coriander","asafoetida","red_chilli","oil","salt"],time:"15 minutes",description:"Cooling, creamy rice with a tempering of mustard and curry leaves.",ingredients:["200 g cooked rice, soft and still warm","150 g plain curd (yoghurt)","50–100 ml milk (optional)","1 green chilli and a little ginger, finely chopped (optional)","Mustard seeds, curry leaves and a pinch of asafoetida (optional)","1 tsp oil","Coriander (optional) and salt"],steps:["Mash the warm rice well with the back of a spoon until soft and almost creamy.","Let it cool for a few minutes, then stir in the curd, milk and salt.","Heat oil in a small pan and pop the mustard seeds.","Add chilli, ginger, curry leaves and asafoetida and cook for 20 seconds.","Pour over the rice, mix, top with coriander if you have it and serve at room temperature or chilled."]},
    {name:"Rava Upma",region:"South Indian",group:"South India",main:["rava","onion"],extras:["green_chilli","ginger","mustard_seeds","curry_leaves","peanuts","cashews","ghee","oil","salt"],time:"20 minutes",description:"A soft, savoury semolina breakfast from the Tamil kitchen.",ingredients:["100 g rava (semolina)","1 onion, finely chopped","1 green chilli and a little ginger (optional)","Mustard seeds, curry leaves and a few cashews or peanuts (optional)","About 450 ml water","1½ tbsp oil or ghee","Salt to taste"],steps:["Dry roast the rava in a pan for 3–4 minutes until fragrant, then set aside.","Heat oil or ghee; pop the mustard seeds, then add the nuts, curry leaves, chilli and ginger.","Add the onion and cook until soft.","Pour in the water, add salt and bring to a rolling boil.","Lower the heat, add the rava in a thin stream while stirring to avoid lumps, cover for 2–3 minutes and fluff before serving."]},
    {name:"Semiya Upma",region:"Tamil Nadu",group:"South India",main:["vermicelli","onion"],extras:["carrot","peas","green_chilli","ginger","mustard_seeds","curry_leaves","cashews","ghee","oil","salt"],time:"20 minutes",description:"A light and quick vermicelli breakfast.",ingredients:["100 g vermicelli, broken into short pieces","1 onion, chopped","Carrot and peas (optional)","1 green chilli (optional)","Mustard seeds and curry leaves (optional)","About 250 ml water","1 tbsp oil or ghee","Salt to taste"],steps:["Dry roast the vermicelli in a pan until light golden and set aside (skip if it is already roasted).","Heat oil; pop mustard seeds, then add curry leaves, chilli and onion and cook until soft.","Add carrot and peas if using, with a splash of water, and cook for 3–4 minutes.","Add the water and salt and bring to a boil.","Add the vermicelli, cover and cook on low heat for 3–4 minutes until the water is absorbed; fluff and serve."]},
    {name:"Cabbage Kootu",region:"Tamil Nadu",group:"South India",main:["cabbage","lentils","coconut"],extras:["cumin","green_chilli","mustard_seeds","curry_leaves","turmeric","red_chilli","oil","salt"],time:"30 minutes",description:"Cabbage and lentils in a mild coconut and cumin gravy.",ingredients:["200 g cabbage, finely chopped","50 g moong dal or toor dal, rinsed","3 tbsp grated coconut","½ tsp cumin and 1 green chilli (optional)","¼ tsp turmeric","Mustard seeds, curry leaves and a dried red chilli (optional)","1 tbsp oil","Salt to taste"],steps:["Cook the dal with turmeric and about 250 ml water until soft: about 15 minutes for moong dal, longer for toor dal (or use a pressure cooker).","Add the cabbage and salt and cook for 6–8 minutes until tender.","Grind the coconut with the cumin and green chilli and a splash of water into a coarse paste.","Stir the paste into the dal and cabbage and simmer for 3–4 minutes; do not boil hard.","Heat oil, pop mustard seeds, add curry leaves and red chilli, pour over the kootu and serve with rice."]},
    {name:"Ven Pongal",region:"Tamil Nadu",group:"South India",main:["rice","lentils"],extras:["black_pepper","cumin","ginger","curry_leaves","cashews","ghee","salt"],time:"30 minutes",description:"Comforting rice and moong dal porridge tempered with pepper, cumin and ghee.",ingredients:["100 g rice","40 g moong dal","About 600 ml water","1 tsp black pepper, coarsely crushed, and 1 tsp cumin","1 tsp ginger, finely chopped (optional)","Curry leaves and a few cashews (optional)","1½ tbsp ghee","Salt to taste"],steps:["Dry roast the moong dal in a pan for 2 minutes until lightly fragrant, then rinse it together with the rice.","Cook the rice and dal with the water and salt until very soft and mushy; a pressure cooker takes about 4 whistles, a pan about 25 minutes.","Mash lightly and loosen with a little hot water until creamy.","Heat ghee and fry the pepper, cumin, ginger, curry leaves and cashews until the cashews are golden.","Stir the tempering into the pongal and serve hot with chutney or sambar."]},
    {name:"Tamarind Rasam (Puli Rasam)",region:"Tamil Nadu",group:"South India",main:["tamarind","tomato"],extras:["rasam_powder","black_pepper","cumin","garlic","lentils","mustard_seeds","curry_leaves","coriander","asafoetida","turmeric","red_chilli","oil","salt"],time:"25 minutes",description:"A thin, peppery and tangy rasam to sip or eat with rice.",ingredients:["Gooseberry-sized ball of tamarind","2 tomatoes, crushed","1–1½ tsp rasam powder (or crushed pepper, cumin and garlic)","¼ tsp turmeric","2–3 tbsp cooked toor dal water (optional)","About 500 ml water","Mustard seeds, curry leaves, a dried red chilli and a pinch of asafoetida for tempering","1 tsp oil","Coriander and salt"],steps:["Soak the tamarind in warm water for 10 minutes, squeeze out the pulp and discard the fibres.","In a pan, combine the tamarind water, crushed tomatoes, turmeric, salt and the rasam powder (or crushed pepper, cumin and garlic) with about 500 ml water.","Simmer for 5–7 minutes until the raw smell of the tamarind is gone.","Add the cooked dal water if using and heat until frothy; do not boil it hard.","Heat oil, pop mustard seeds, add the chilli, curry leaves and asafoetida, pour over the rasam, add coriander and serve."]},
    {name:"Onion Tomato Chutney",region:"Tamil Nadu",group:"South India",main:["onion","tomato","red_chilli"],extras:["garlic","urad_dal","tamarind","mustard_seeds","curry_leaves","oil","salt"],time:"20 minutes",description:"A spicy, rustic chutney for idli and dosa.",ingredients:["1 onion, chopped","2 tomatoes, chopped","3–4 dried red chillies","1 tsp urad dal (optional)","2 garlic cloves (optional)","1½ tbsp oil","Mustard seeds and curry leaves for tempering (optional)","Salt to taste"],steps:["Heat 1 tbsp oil and fry the urad dal and dried red chillies for 1 minute.","Add the garlic and onion and cook until soft and light golden.","Add the tomatoes and salt and cook until completely soft and the oil starts to separate.","Let the mixture cool, then grind to a coarse or smooth chutney, adding a splash of water if needed.","Heat the remaining oil, pop mustard seeds, add curry leaves, pour over the chutney and serve."]},
    {name:"Raw Banana Fry (Vazhakkai Poriyal)",region:"Tamil Nadu",group:"South India",main:["raw_banana"],extras:["mustard_seeds","curry_leaves","coconut","urad_dal","green_chilli","red_chilli","turmeric","oil","salt"],time:"25 minutes",description:"A dry stir-fry of raw plantain with mustard and curry leaves.",ingredients:["2 raw bananas (plantains)","1½ tbsp oil","½ tsp mustard seeds and a few curry leaves (optional)","1 tsp urad dal (optional)","1 green or dried red chilli (optional)","¼ tsp turmeric","2 tbsp grated coconut (optional)","Salt to taste"],steps:["Rub a little oil on your hands and knife, peel the bananas and cut them into small cubes; drop them into water with a pinch of turmeric to stop browning.","Boil or steam the cubes for 8–10 minutes until just tender; drain well.","Heat oil, pop the mustard seeds and fry the urad dal, chilli and curry leaves.","Add the banana, turmeric and salt and stir-fry over medium heat for 5–7 minutes until lightly crisp at the edges.","Stir in the coconut if using and serve with rice and sambar or rasam."]},
    {name:"Egg Podimas (Muttai Poriyal)",region:"Tamil Nadu",group:"South India",main:["egg","onion"],extras:["green_chilli","curry_leaves","mustard_seeds","turmeric","coriander","oil","salt"],time:"15 minutes",description:"Soft, spiced scrambled eggs with onion and curry leaves.",ingredients:["3 eggs","1 onion, finely chopped","1 green chilli, chopped (optional)","Mustard seeds and curry leaves (optional)","¼ tsp turmeric","Black pepper (optional)","1 tbsp oil","Coriander and salt"],steps:["Heat oil, pop mustard seeds and add curry leaves if using.","Add the onion and green chilli and cook until the onion is soft and golden.","Add turmeric and salt and stir for 10 seconds.","Break the eggs into the pan and stir gently until cooked through and crumbly, 3–4 minutes.","Finish with pepper and coriander and serve with rice or chapati."]},
    {name:"Beetroot Poriyal",region:"Tamil Nadu",group:"South India",main:["beetroot"],extras:["coconut","mustard_seeds","urad_dal","curry_leaves","green_chilli","onion","oil","salt"],time:"20 minutes",description:"A bright pink stir-fry finished with coconut.",ingredients:["2 beetroots, peeled and finely diced or grated","1 tbsp oil","½ tsp mustard seeds and 1 tsp urad dal (optional)","Curry leaves and 1 green chilli (optional)","2 tbsp grated coconut (optional)","Salt and a splash of water"],steps:["Heat oil; pop the mustard seeds and fry the urad dal, curry leaves and chilli.","Add the beetroot, salt and a splash of water.","Cover and cook on medium-low heat for 8–10 minutes until tender, stirring occasionally.","Uncover and cook for 2 minutes to dry off any excess water.","Stir in the coconut and serve."]},
    {name:"Dal Tadka",region:"Punjabi",group:"North India",main:["lentils","onion","tomato"],extras:["garlic","ginger","green_chilli","cumin","turmeric","chilli_powder","garam_masala","coriander","ghee","oil","salt"],time:"35 minutes",description:"Creamy yellow dal finished with a sizzling garlic and cumin tempering.",ingredients:["100 g toor dal (or half toor, half moong), rinsed","1 onion, chopped","1 tomato, chopped","3 garlic cloves, chopped","1 tsp ginger, chopped","1 green chilli, slit","½ tsp turmeric","½ tsp cumin seeds","½ tsp chilli powder","1 tbsp ghee or oil","Fresh coriander (optional)","Salt to taste"],steps:["Boil the dal with turmeric and about 400 ml water until completely soft: 3–4 whistles in a pressure cooker, or about 30 minutes in a pan. Mash lightly and add salt.","Heat ghee in a pan, add the cumin seeds and let them sizzle.","Add the onion, garlic, ginger and green chilli and cook until golden.","Add the tomato and chilli powder and cook until soft and oily at the edges.","Pour in the dal, simmer for 5 minutes, loosen with hot water if needed and finish with coriander."]},
    {name:"Rajma Masala",region:"Punjabi",group:"North India",main:["rajma","onion","tomato"],extras:["garlic","ginger","green_chilli","cumin","turmeric","chilli_powder","coriander_powder","garam_masala","coriander","oil","salt"],time:"40 minutes",description:"Kidney beans simmered in a thick, spiced onion and tomato gravy, great with rice.",ingredients:["1 can (400 g) cooked kidney beans, drained","1 onion, finely chopped","2 tomatoes, pureed","3 garlic cloves and 1 tsp ginger, chopped","½ tsp cumin seeds","½ tsp turmeric","1 tsp coriander powder","½ tsp chilli powder","½ tsp garam masala","2 tbsp oil","Fresh coriander (optional)","Salt to taste"],steps:["Heat oil and add the cumin seeds.","Add the onion and cook until golden brown.","Add the garlic and ginger and cook for 1 minute.","Add the tomato puree, turmeric, coriander powder and chilli powder; cook for 8 minutes until the oil separates.","Add the beans, 250 ml water and salt; simmer for 15–20 minutes, mashing a few beans to thicken. Finish with garam masala and coriander. If you use dried beans instead of canned, soak them overnight and boil them hard for at least 10 minutes, then cook until completely soft before using."]},
    {name:"Palak Paneer",region:"Punjabi",group:"North India",main:["spinach","paneer"],extras:["onion","tomato","garlic","ginger","green_chilli","cumin","turmeric","garam_masala","ghee","oil","salt"],time:"30 minutes",description:"Paneer cubes in a smooth, mildly spiced spinach gravy.",ingredients:["200 g spinach","150 g paneer, cubed","1 onion, chopped","1 tomato, chopped","2 garlic cloves and 1 tsp ginger, chopped","1 green chilli","½ tsp cumin seeds","¼ tsp turmeric","½ tsp garam masala","1 tbsp oil or ghee","A splash of milk or cream (optional)","Salt to taste"],steps:["Boil the spinach for 2 minutes, drain and cool in cold water, then blend smooth with the green chilli.","Heat oil, add the cumin seeds, then the onion, and cook until golden.","Add the garlic, ginger, tomato and turmeric and cook until soft.","Add the spinach puree and salt and simmer gently for 5 minutes.","Add the paneer and garam masala, simmer for 3–4 minutes and finish with a splash of milk or cream if you like."]},
    {name:"Aloo Gobi",region:"Punjabi",group:"North India",main:["potato","cauliflower"],extras:["onion","tomato","ginger","green_chilli","cumin","turmeric","coriander_powder","garam_masala","coriander","oil","salt"],time:"30 minutes",description:"A dry, golden potato and cauliflower stir-fry with everyday spices.",ingredients:["2 potatoes, diced","300 g cauliflower florets","1 onion, chopped","1 tomato, chopped (optional)","1 tsp ginger, chopped","1 green chilli","½ tsp cumin seeds","½ tsp turmeric","1 tsp coriander powder","½ tsp garam masala","2 tbsp oil","Fresh coriander and salt"],steps:["Heat oil, add the cumin seeds, then the onion, ginger and green chilli; cook until golden.","Add the tomato (if using), turmeric and coriander powder and cook for 2 minutes.","Add the potatoes, cauliflower and salt and stir well.","Cover and cook on low heat for 15–18 minutes, stirring now and then, until both vegetables are tender.","Finish with garam masala and coriander."]},
    {name:"Baingan Bharta",region:"Punjabi",group:"North India",main:["aubergine","onion","tomato"],extras:["garlic","ginger","green_chilli","cumin","turmeric","chilli_powder","garam_masala","coriander","oil","salt"],time:"40 minutes",description:"Smoky roasted aubergine mashed with onion, tomato and spices.",ingredients:["1 large aubergine","1 onion, finely chopped","2 tomatoes, chopped","3 garlic cloves and 1 tsp ginger, chopped","1 green chilli","½ tsp cumin seeds","¼ tsp turmeric","½ tsp chilli powder","½ tsp garam masala","2 tbsp oil","Fresh coriander and salt"],steps:["Prick the aubergine in a few places and roast it over a gas flame, turning often, for 10–15 minutes, or in a 200°C oven for 35–40 minutes, until the skin is charred and the flesh is very soft.","Cool slightly, peel off the skin and mash the flesh.","Heat oil, add the cumin seeds, then the onion, garlic, ginger and green chilli, and cook until golden.","Add the tomatoes, turmeric and chilli powder and cook until soft and oily.","Add the mashed aubergine and salt, cook for 5–6 minutes, and finish with garam masala and coriander."]},
    {name:"Bhindi Masala",region:"North Indian",group:"North India",main:["okra","onion","tomato"],extras:["ginger","green_chilli","cumin","turmeric","coriander_powder","chilli_powder","garam_masala","oil","salt"],time:"25 minutes",description:"Crisp-tender okra cooked with onion, tomato and spices.",ingredients:["250 g okra, washed, dried and cut into rounds","1 onion, sliced","1 tomato, chopped","1 tsp ginger, chopped","1 green chilli, slit","½ tsp cumin seeds","¼ tsp turmeric","1 tsp coriander powder","½ tsp chilli powder","½ tsp garam masala","2 tbsp oil","Salt to taste"],steps:["Make sure the okra is completely dry before cutting, so it does not turn slimy.","Heat 1 tbsp oil and fry the okra for 8–10 minutes, stirring often, until it is no longer sticky. Set aside.","In the same pan, heat the remaining oil, add the cumin seeds, then the onion, ginger and green chilli, and cook until golden.","Add the tomato and the spices and cook until soft.","Return the okra, add salt and cook uncovered for 3–4 minutes. Finish with garam masala."]},
    {name:"Matar Paneer",region:"Punjabi",group:"North India",main:["peas","paneer","tomato","onion"],extras:["garlic","ginger","green_chilli","cumin","turmeric","chilli_powder","coriander_powder","garam_masala","coriander","oil","salt"],time:"30 minutes",description:"Green peas and paneer in a rich tomato and onion gravy.",ingredients:["100 g green peas (fresh or frozen)","150 g paneer, cubed","1 onion, chopped","2 tomatoes, pureed","2 garlic cloves and 1 tsp ginger, chopped","½ tsp cumin seeds","¼ tsp turmeric","½ tsp chilli powder","1 tsp coriander powder","½ tsp garam masala","2 tbsp oil","Fresh coriander and salt"],steps:["Heat oil, add the cumin seeds and the onion, and cook until golden.","Add the garlic and ginger and cook for 1 minute.","Add the tomato puree and the spices and cook for 8 minutes until the oil separates.","Add the peas, 150 ml water and salt and simmer for 5 minutes.","Add the paneer and garam masala, simmer for 3–4 minutes and finish with coriander."]},
    {name:"Egg Bhurji",region:"Mumbai street style",group:"West India",main:["egg","onion","tomato"],extras:["green_chilli","turmeric","chilli_powder","coriander","oil","salt"],time:"15 minutes",description:"Spicy scrambled eggs with onion and tomato, the way they are made at Mumbai street stalls.",ingredients:["3 eggs","1 onion, finely chopped","1 tomato, chopped","1 green chilli, chopped","¼ tsp turmeric","¼ tsp chilli powder","1 tbsp oil","Fresh coriander and salt"],steps:["Heat oil and cook the onion and green chilli until soft and golden.","Add the tomato, turmeric, chilli powder and salt and cook for 2–3 minutes until mushy.","Beat the eggs lightly and pour them into the pan.","Stir continuously on medium heat until the eggs are cooked through and crumbly, 3–4 minutes.","Finish with coriander and serve with bread, chapati or rice."]},
    {name:"Kanda Poha",region:"Maharashtrian",group:"West India",main:["poha","onion"],extras:["peanuts","green_chilli","mustard_seeds","curry_leaves","turmeric","lemon","coriander","oil","salt"],time:"15 minutes",description:"A light flattened-rice breakfast with onion, peanuts and lemon.",ingredients:["100 g thick poha (flattened rice)","1 onion, finely chopped","2 tbsp peanuts","1 green chilli, chopped","½ tsp mustard seeds","A few curry leaves","¼ tsp turmeric","Juice of ½ lemon","1 tbsp oil","Fresh coriander, salt and a pinch of sugar"],steps:["Rinse the poha in a sieve under running water for about a minute until it softens but does not turn mushy. Drain for 5 minutes and mix in salt and a pinch of sugar.","Heat oil, fry the peanuts until golden, then add the mustard seeds, curry leaves and green chilli.","Add the onion and cook until soft.","Add the turmeric and poha and mix gently for 2–3 minutes until hot.","Switch off the heat, add the lemon juice and coriander and serve."]},
    {name:"Methi Thepla",region:"Gujarati",group:"West India",main:["wheat_flour","fenugreek"],extras:["curd","gram_flour","ginger","green_chilli","turmeric","chilli_powder","cumin","oil","salt"],time:"35 minutes",description:"Soft Gujarati flatbreads flavoured with fresh fenugreek leaves, ideal for travel and tiffin.",ingredients:["150 g wheat flour (atta)","1 cup (about 50 g) fresh methi leaves, chopped","2 tbsp curd","1 tbsp gram flour (optional)","½ tsp turmeric","½ tsp chilli powder","½ tsp cumin seeds","1 tsp ginger and green chilli paste","2 tbsp oil, plus more for cooking","Salt and water as needed"],steps:["Mix the flour, methi, curd, gram flour, spices, ginger-chilli paste, salt and 2 tbsp oil.","Add a little water at a time and knead into a soft dough. Rest it for 10 minutes.","Divide into 8 balls and roll each into a thin round, dusting with flour as needed.","Cook each thepla on a hot tawa, brushing a little oil on both sides, until golden brown spots appear.","Serve warm with curd or pickle."]},
    {name:"Gujarati Kadhi",region:"Gujarati",group:"West India",main:["curd","gram_flour"],extras:["ginger","green_chilli","cumin","mustard_seeds","curry_leaves","turmeric","red_chilli","ghee","oil","salt"],time:"25 minutes",description:"A light, tangy and slightly sweet yoghurt soup served with rice or khichdi.",ingredients:["250 g curd, slightly sour","2 tbsp gram flour","500 ml water","¼ tsp turmeric","1 tsp ginger and green chilli, finely chopped","1 tsp sugar (optional)","Salt to taste","For the tempering: 1 tbsp ghee, ½ tsp mustard seeds, ½ tsp cumin seeds, a few curry leaves, 1 dried red chilli"],steps:["Whisk the curd, gram flour and water until completely smooth, with no lumps.","Add the turmeric, salt, ginger-chilli and sugar, and bring to a gentle boil over medium heat, stirring constantly.","Lower the heat and simmer for 12–15 minutes, stirring often so the kadhi does not split.","Heat ghee in a small pan, add the mustard seeds, cumin, curry leaves and red chilli, and let them sizzle.","Pour the tempering into the kadhi and serve hot with rice or khichdi."]},
    {name:"Besan Chilla",region:"North Indian",group:"North India",main:["gram_flour","onion"],extras:["tomato","green_chilli","ginger","cumin","turmeric","coriander","oil","salt"],time:"15 minutes",description:"Savoury gram flour pancakes with onion, quick enough for any breakfast.",ingredients:["100 g gram flour (besan)","1 onion, finely chopped","1 tomato, finely chopped (optional)","1 green chilli, chopped","¼ tsp turmeric","½ tsp cumin seeds","About 150 ml water","Fresh coriander and salt","Oil for cooking"],steps:["Whisk the gram flour, water, turmeric, cumin and salt into a smooth, pourable batter with no lumps.","Stir in the onion, tomato, green chilli and coriander and rest for 5 minutes.","Heat a non-stick pan over medium heat and grease it lightly.","Pour a ladle of batter, spread it into a round and cook for 2–3 minutes.","Drizzle a little oil around the edge, flip, cook for 2 more minutes and serve with chutney or curd."]},
    {name:"Moong Dal Khichdi",region:"Pan-Indian",group:"Across India",main:["rice","lentils"],extras:["ghee","cumin","ginger","green_chilli","turmeric","black_pepper","curry_leaves","salt"],time:"30 minutes",description:"Comforting one-pot rice and dal, loved in homes across India.",ingredients:["100 g rice","50 g moong dal","About 600 ml water","½ tsp turmeric","1 tsp ginger, chopped","1 green chilli, slit","½ tsp cumin seeds","1 tbsp ghee","Salt to taste"],steps:["Rinse the rice and dal together.","Cook with the water, turmeric and salt until very soft and mushy: about 3 whistles in a pressure cooker, or 25 minutes in a covered pan.","Heat ghee in a small pan and add the cumin seeds, ginger and green chilli.","Stir the tempering into the khichdi and loosen with a little hot water if needed.","Serve hot with curd, pickle or papad."]},
    {name:"Jeera Rice",region:"North Indian",group:"North India",main:["rice","cumin"],extras:["ghee","oil","salt"],time:"30 minutes",description:"Fragrant basmati rice tempered with cumin seeds.",ingredients:["150 g basmati rice","1 tsp cumin seeds","1 tbsp ghee or oil","300 ml water","Salt to taste"],steps:["Rinse the rice until the water runs clear and soak it for 20 minutes, then drain.","Heat ghee in a pan and add the cumin seeds until they sizzle.","Add the rice and stir gently for 1 minute.","Add the water and salt, bring to a boil, then cover and cook on the lowest heat for 12–15 minutes.","Rest for 5 minutes, then fluff with a fork."]},
    {name:"Aloo Paratha",region:"Punjabi",group:"North India",main:["wheat_flour","potato"],extras:["green_chilli","ginger","cumin","coriander","chilli_powder","garam_masala","ghee","oil","salt"],time:"40 minutes",description:"Whole wheat flatbreads stuffed with spiced mashed potato.",ingredients:["150 g wheat flour (atta)","2 medium potatoes, boiled and mashed","1 green chilli and 1 tsp ginger, finely chopped","½ tsp cumin seeds","½ tsp chilli powder","½ tsp garam masala","Fresh coriander","Ghee or oil for cooking","Salt and water as needed"],steps:["Knead the flour with a pinch of salt and enough water into a soft dough. Rest it for 15 minutes.","Mix the mashed potato with the green chilli, ginger, cumin, chilli powder, garam masala, coriander and salt.","Divide the dough into 4 balls. Flatten each, place a portion of filling in the centre, seal the edges and roll out gently.","Cook each paratha on a hot tawa, spreading ghee on both sides, until golden brown spots appear.","Serve hot with curd or pickle."]},
    {name:"Macher Jhol",region:"Bengali",group:"East India",main:["fish","potato"],extras:["tomato","ginger","green_chilli","cumin","turmeric","chilli_powder","coriander","oil","salt"],time:"30 minutes",description:"A light Bengali fish curry with potato, served with plain rice.",ingredients:["300 g firm fish pieces, such as rohu","1 potato, cut into wedges","1 tomato, chopped","1 tsp ginger paste","½ tsp turmeric","½ tsp chilli powder","½ tsp cumin seeds","2 green chillies, slit","2 tbsp mustard oil or any cooking oil","400 ml water","Fresh coriander and salt"],steps:["Rub the fish with salt and a pinch of turmeric and leave for 10 minutes.","Heat the oil (if you use mustard oil, heat it until it just smokes, then lower the heat) and fry the fish for 1 minute on each side. Set aside.","In the same oil, fry the potato wedges until lightly golden.","Add the cumin seeds, ginger paste, tomato, turmeric and chilli powder and cook until soft.","Add the water and salt, boil, and simmer for 8–10 minutes until the potato is nearly tender.","Gently add the fish and green chillies, simmer for 5 minutes until the fish is cooked, and finish with coriander."]}
  ];

  const labels = {
    tomato:"tomato", potato:"potato", lentils:"lentils / dal",
    dosa_batter:"dosa or idli batter", aubergine:"brinjal",
    green_chilli:"green chilli", curry_leaves:"curry leaves",
    mustard_seeds:"mustard seeds", garam_masala:"garam masala",
    wheat_flour:"wheat flour (atta)", gram_flour:"gram flour (besan)",
    poha:"poha (flattened rice)", rajma:"rajma (kidney beans)"
  };

  const label = key => labels[key] || key.replaceAll("_", " ");

  // Picture for each dish. A real photo named <dish>.jpg in the images
  // folder is used automatically if it exists; otherwise the illustration.
  const slugOf = dish =>
    dish.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  function dishImage(dish, small) {
    const img = document.createElement("img");
    const slug = slugOf(dish);
    img.alt = dish.name + " (" + dish.region + ")";
    img.loading = "lazy";
    img.decoding = "async";
    if (small) {
      img.src = "/images/thumbs/" + slug + ".png";
      img.width = 320;
      img.height = 240;
      img.style.cssText =
        "display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;" +
        "border-radius:10px;margin-bottom:10px;background:#efe3c3;";
    } else {
      img.src = "/images/" + slug + ".jpg";
      img.onerror = () => {
        img.onerror = null;
        img.src = "/images/" + slug + ".png";
      };
      img.width = 800;
      img.height = 600;
      img.style.cssText =
        "display:block;width:100%;max-width:560px;height:auto;aspect-ratio:4/3;" +
        "object-fit:cover;border-radius:14px;margin:6px 0 12px;background:#efe3c3;";
    }
    return img;
  }
  // Dishes from every region are treated equally: best ingredient match first.
  const byPriority = (a, b) =>
    b.matched.length - a.matched.length ||
    a.name.localeCompare(b.name);
  let available = [];
  let shown = new Set();
  let lastSuggestions = null;
  let lastCounts = null;
  let maxMinutes = null;
  let syncPicks = () => {};

  const minutesOf = dish => parseInt(dish.time, 10) || 0;

  // Clears the results without moving the cursor into the text box.
  function clearResults() {
    available = [];
    lastCounts = null;

    const result = resultArea();
    result.replaceChildren();

    const message = document.createElement("p");
    message.textContent =
      "Pick or type the ingredients you have and I'll suggest what to cook.";
    result.appendChild(message);

    syncPicks();
  }

  function findIngredients(text) {
    let remaining = " " + text.toLowerCase() + " ";
    const found = new Set();

    phraseList.forEach(({ key, word }) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp("(^|[^a-z])" + escaped + "(?=[^a-z]|$)", "g");

      // When a phrase matches, blank it out so shorter words inside it
      // (like "coriander" in "coriander powder") are not counted again.
      remaining = remaining.replace(pattern, (match, before) => {
        found.add(key);
        return before + " ";
      });
    });

    found.forEach(key => (implies[key] || []).forEach(k => found.add(k)));
    return Array.from(found);
  }

  function resultArea() {
    let result = content.querySelector(".chat-result");

    if (!result) {
      result = document.createElement("section");
      result.className = "chat-result";
      result.style.cssText =
        "grid-column:1/-1;width:100%;margin-top:24px;padding:20px;background:#f0f6ef;border-radius:14px;text-align:left;line-height:1.6;color:#234b35;box-sizing:border-box;";
      content.appendChild(result);
    }

    return result;
  }

  function makeButton(text, callback) {
    const el = document.createElement("button");
    el.type = "button";
    el.textContent = text;
    el.style.cssText =
      "padding:10px 16px;margin:8px 8px 0 0;border:0;border-radius:8px;background:#176b43;color:white;font-weight:600;cursor:pointer;";
    el.addEventListener("click", callback);
    return el;
  }

  function renderRecipe(dish) {
    const result = resultArea();
    result.replaceChildren();

    result.appendChild(makeButton("← Back to suggestions", () => {
      renderSuggestions();
    }));

    const heading = document.createElement("h2");
    heading.textContent = "🍲 " + dish.name;
    heading.style.color = "#176b43";
    result.appendChild(heading);
    result.appendChild(dishImage(dish, false));

    const description = document.createElement("p");
    description.textContent = dish.description;
    result.appendChild(description);

    const meta = document.createElement("p");
    meta.textContent =
      "Serves 2 · Estimated total time: " + dish.time +
      (dish.region ? " · " + dish.region : "");
    result.appendChild(meta);

    const pageLink = document.createElement("p");
    const anchor = document.createElement("a");
    anchor.href = "/recipes/" + slugOf(dish) + ".html";
    anchor.textContent = "Open this recipe as its own page (easy to share) →";
    anchor.style.cssText = "color:#176b43;font-weight:600;";
    pageLink.appendChild(anchor);
    result.appendChild(pageLink);

    const shareP = document.createElement("p");
    const share = document.createElement("a");
    const shareUrl = "https://ennasamayal.com/recipes/" + slugOf(dish) + ".html";
    share.href = "https://wa.me/?text=" + encodeURIComponent(
      dish.name + " - ready in " + dish.time + ". Full recipe: " + shareUrl);
    share.target = "_blank";
    share.rel = "noopener";
    share.textContent = "💬 Share on WhatsApp";
    share.style.cssText =
      "display:inline-block;padding:9px 16px;border-radius:999px;background:#25d366;" +
      "color:#fff;font-weight:700;font-size:14px;text-decoration:none;";
    shareP.appendChild(share);
    result.appendChild(shareP);

    const ingredientsHeading = document.createElement("h3");
    ingredientsHeading.textContent = "Ingredients";
    result.appendChild(ingredientsHeading);

    const note = document.createElement("p");
    note.textContent = "Tick ingredients as you prepare them.";
    result.appendChild(note);

    const list = document.createElement("div");
    list.style.cssText =
      "padding:12px 16px;background:white;border-radius:10px;border:1px solid #dce8da;";

    dish.ingredients.forEach(item => {
      const line = document.createElement("label");
      line.style.cssText =
        "display:flex;gap:10px;align-items:flex-start;margin:8px 0;cursor:pointer;";

      const check = document.createElement("input");
      check.type = "checkbox";

      const span = document.createElement("span");
      span.textContent = item;

      check.addEventListener("change", () => {
        span.style.textDecoration = check.checked ? "line-through" : "none";
        span.style.opacity = check.checked ? ".65" : "1";
      });

      line.append(check, span);
      list.appendChild(line);
    });

    result.appendChild(list);

    const stepsHeading = document.createElement("h3");
    stepsHeading.textContent = "Step-by-step instructions";
    result.appendChild(stepsHeading);

    const steps = document.createElement("ol");

    dish.steps.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      li.style.marginBottom = "10px";
      steps.appendChild(li);
    });

    result.appendChild(steps);
    result.scrollIntoView({ behavior:"smooth", block:"nearest" });
  }

  function renderSuggestions(shouldScroll = true) {
    const result = resultArea();
    result.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = "Let's cook with what you have! 🍲";
    heading.style.cssText =
      "margin:0 0 10px;font-size:22px;color:#176b43;";
    result.appendChild(heading);

    const summary = document.createElement("p");
    summary.textContent = "Your ingredients (tap one to remove it):";
    summary.style.marginBottom = "4px";
    result.appendChild(summary);

    const chips = document.createElement("div");
    chips.style.cssText =
      "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;";

    available.forEach(key => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = label(key) + " ✕";
      chip.setAttribute("aria-label", "Remove " + label(key));
      chip.style.cssText =
        "padding:6px 12px;border:1px solid #176b43;border-radius:999px;" +
        "background:white;color:#176b43;font-weight:600;cursor:pointer;";
      chip.addEventListener("click", () => {
        const dropped = [key, ...(implies[key] || [])];
        available = available.filter(k => !dropped.includes(k));
        if (available.length) {
          renderSuggestions(false);
        } else {
          clearResults();
        }
      });
      chips.appendChild(chip);
    });

    result.appendChild(chips);

    if (maxMinutes !== null) {
      const timeNote = document.createElement("p");
      timeNote.textContent =
        "⏱ Showing dishes ready in " + maxMinutes + " minutes or less.";
      result.appendChild(timeNote);
    }

    // Compare every dish with the ingredients entered.
    const analysed = dishes
      .filter(dish => maxMinutes === null || minutesOf(dish) <= maxMinutes)
      .map(dish => {
      const matched = dish.main.filter(key => available.includes(key));
      const missing = dish.main.filter(key => !available.includes(key));

      return {
        ...dish,
        matched,
        missing,
        ratio: matched.length / dish.main.length
      };
    });

    // 1. Every main ingredient is available.
    const ready = analysed.filter(dish =>
      dish.matched.length > 0 && dish.missing.length === 0
    );

    // 2. At least one main ingredient matches and exactly
    // one main ingredient is missing.
    const nearlyReady = analysed.filter(dish =>
      dish.matched.length > 0 &&
      dish.missing.length === 1
    );

    // 3. Other relevant dishes, without duplicating the
    // dishes already shown in the first two sections.
    ready.sort(byPriority);
    nearlyReady.sort(byPriority);

    const readyNames = new Set(ready.map(dish => dish.name));
    const nearlyNames = new Set(nearlyReady.map(dish => dish.name));

    const suggestions = analysed
      .filter(dish =>
        dish.matched.length > 0 &&
        !readyNames.has(dish.name) &&
        !nearlyNames.has(dish.name)
      )
      .sort((a, b) =>
        b.ratio - a.ratio ||
        b.matched.length - a.matched.length
      )
      .slice(0, 4);

    // Create a heading for each section.
    function addSection(title, subtitle) {
      const section = document.createElement("section");
      section.style.marginTop = "24px";

      const h = document.createElement("h3");
      h.textContent = title;
      h.style.cssText = "color:#176b43;margin-bottom:6px;";

      const p = document.createElement("p");
      p.textContent = subtitle;

      section.append(h, p);
      result.appendChild(section);
      return section;
    }

    // Render one dish card.
    function addDishCard(section, dish, type) {
      const card = document.createElement("article");
      card.style.cssText =
        "padding:14px;margin:12px 0;background:white;" +
        "border:1px solid #dce8da;border-radius:12px;";

      const title = document.createElement("h4");
      title.textContent = dish.name;
      title.style.cssText =
        "margin:0 0 8px;font-size:18px;color:#176b43;";

      const description = document.createElement("p");
      description.textContent = dish.description;

      const have = document.createElement("p");
      have.textContent =
        "You have: " + dish.matched.map(label).join(", ");

      const where = document.createElement("p");
      where.textContent = "📍 " + dish.region;
      where.style.cssText = "margin:0 0 6px;font-size:12px;font-weight:600;color:#6d7869;";

      card.append(dishImage(dish, true), title, where, description, have);

      if (type === "ready") {
        const status = document.createElement("p");
        status.textContent =
          "✅ You have all the main ingredients.";
        card.appendChild(status);
      } else if (type === "nearly") {
        const missing = document.createElement("p");
        missing.textContent =
          "🛒 You need: " + dish.missing.map(label).join(", ");
        card.appendChild(missing);
      } else {
        const missing = document.createElement("p");
        missing.textContent = dish.missing.length
          ? "You may also need: " + dish.missing.map(label).join(", ")
          : "You have the main ingredients.";
        card.appendChild(missing);
      }

      const time = document.createElement("p");
      time.textContent =
        "Estimated time: " + dish.time + (dish.region ? " · " + dish.region : "");

      const view = makeButton("View full recipe →", () => {
        renderRecipe(dish);
      });

      card.append(time, view);
      section.appendChild(card);
    }

    // Show the first few dishes, with a button to reveal the rest.
    function addDishList(section, list, type) {
      const limit = 5;
      list.slice(0, limit).forEach(dish => addDishCard(section, dish, type));

      if (list.length > limit) {
        const more = makeButton(
          "Show " + (list.length - limit) + " more " + (list.length - limit === 1 ? "dish" : "dishes"),
          () => {
            list.slice(limit).forEach(dish => addDishCard(section, dish, type));
            more.remove();
          }
        );
        more.style.background = "#52685a";
        section.appendChild(more);
      }
    }

    // SECTION 1: dishes ready to make.
    const readySection = addSection(
      "1. 🍲 Dishes you can make",
      "These dishes have all their main ingredients in your list."
    );

    if (ready.length) {
      addDishList(readySection, ready, "ready");
    } else {
      const p = document.createElement("p");
      p.textContent =
        "No complete matches yet. Check the missing ingredients below.";
      readySection.appendChild(p);
    }

    // SECTION 2: dishes missing just one main ingredient.
    const nearlySection = addSection(
      "2. 🛒 Missing ingredients",
      "You're just one main ingredient away from making these dishes."
    );

    if (nearlyReady.length) {
      addDishList(nearlySection, nearlyReady, "nearly");
    } else {
      const p = document.createElement("p");
      p.textContent =
        "No dishes are just one main ingredient away at the moment.";
      nearlySection.appendChild(p);
    }

    // SECTION 3: additional ideas based on available ingredients.
    const suggestionsSection = addSection(
      "3. 💡 My suggestions",
      "Here are a few more ideas using some of your ingredients."
    );

    if (suggestions.length) {
      suggestions.forEach(dish =>
        addDishCard(suggestionsSection, dish, "suggestion")
      );
    } else {
      const p = document.createElement("p");
      p.textContent =
        "Add another ingredient to discover more dishes.";
      suggestionsSection.appendChild(p);
    }

    const reset = makeButton("Start a new search", resetSearch);
    reset.style.background = "#52685a";
    result.appendChild(reset);

    lastCounts = { ready: ready.length, nearly: nearlyReady.length };
    syncPicks();

    if (shouldScroll) {
      result.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  }

  function resetSearch() {
    available = [];
    shown = new Set();
    lastSuggestions = null;

    const result = resultArea();
    result.replaceChildren();

    const message = document.createElement("p");
    message.textContent =
      "Let's start fresh! What ingredients do you have at home?";
    result.appendChild(message);

    lastCounts = null;
    syncPicks();

    input.value = "";
    input.placeholder = "Tell me what ingredients you have...";
    input.focus();
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const question = input.value.trim().toLowerCase();

    if (!question) {
      input.focus();
      return;
    }

    if ([
      "start again",
      "new search",
      "clear ingredients",
      "clear search",
      "clear"
    ].includes(question)) {
      resetSearch();
      return;
    }

    const found = findIngredients(question);

    if (!found.length) {
      const result = resultArea();
      result.textContent =
        "I couldn't identify an ingredient. Try rice (arisi), tomato (thakkali), onion (vengayam), potato, dal (paruppu), garlic or ginger.";
      input.value = "";
      input.focus();
      return;
    }

    found.forEach(key => {
      if (!available.includes(key)) {
        available.push(key);
      }
    });

    try {
      renderSuggestions();
    } catch (error) {
      console.error("Enna Samayal error:", error);
      resultArea().textContent =
        "Sorry, something went wrong (" + error.message + "). Please press Start again or refresh the page.";
    }

    input.value = "";
    input.placeholder = "Tell me any other ingredients you have...";
    input.focus();
  });

  // Tap-to-pick panel: ingredient buttons and a "time I have" filter.
  const pickGroups = [
    ["🥕 Vegetables", ["tomato","onion","potato","carrot","beans","peas","cabbage","cauliflower","aubergine","okra","beetroot","spinach","capsicum","raw_banana"]],
    ["🍚 Rice, dal, flours and tiffin", ["rice","lentils","chickpeas","rajma","dosa_batter","rava","vermicelli","poha","wheat_flour","gram_flour","bread","oats"]],
    ["🥚 Protein, dairy and coconut", ["egg","chicken","fish","paneer","curd","milk","coconut"]],
    ["🌶️ Masalas and flavourings", ["green_chilli","red_chilli","garlic","ginger","curry_leaves","mustard_seeds","cumin","black_pepper","tamarind","sambar_powder","rasam_powder","lemon","coriander","mint","peanuts","cashews","ghee"]]
  ];

  function buildPicks() {
    const panel = document.createElement("section");
    panel.className = "quick-picks";
    panel.style.cssText =
      "width:100%;margin-top:16px;padding:16px;background:white;" +
      "border:1px solid #dce8da;border-radius:14px;text-align:left;" +
      "color:#234b35;box-sizing:border-box;";

    const title = document.createElement("h3");
    title.textContent = "👋 What's in your kitchen today?";
    title.style.cssText = "margin:0 0 4px;color:#176b43;";

    const intro = document.createElement("p");
    intro.textContent =
      "Tap what you have (or type it above) and I'll suggest what to cook.";
    intro.style.margin = "0 0 12px";

    panel.append(title, intro);

    const styleToggle = (el, on) => {
      el.setAttribute("aria-pressed", on ? "true" : "false");
      el.style.cssText =
        "padding:8px 14px;border-radius:999px;font-weight:600;" +
        "cursor:pointer;border:1px solid #176b43;" +
        (on ? "background:#176b43;color:white;"
            : "background:white;color:#176b43;");
    };

    const pills = new Map();

    pickGroups.forEach(([name, keys], index) => {
      const details = document.createElement("details");
      details.open = index === 0;
      details.style.marginBottom = "8px";

      const summary = document.createElement("summary");
      summary.textContent = name;
      summary.style.cssText = "cursor:pointer;font-weight:600;padding:6px 0;";
      details.appendChild(summary);

      const wrap = document.createElement("div");
      wrap.style.cssText =
        "display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px;";

      keys.forEach(key => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.textContent = label(key);
        pill.addEventListener("click", () => {
          if (available.includes(key)) {
            const dropped = [key, ...(implies[key] || [])];
            available = available.filter(k => !dropped.includes(k));
          } else {
            available.push(key);
          }

          if (available.length) {
            renderSuggestions(false);
          } else {
            clearResults();
          }
        });
        pills.set(key, pill);
        wrap.appendChild(pill);
      });

      details.appendChild(wrap);
      panel.appendChild(details);
    });

    const timeRow = document.createElement("div");
    timeRow.style.cssText =
      "display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;";

    const timeLabel = document.createElement("span");
    timeLabel.textContent = "⏱ Time I have:";
    timeLabel.style.fontWeight = "600";
    timeRow.appendChild(timeLabel);

    const timeButtons = [];

    [["Any time", null], ["15 min or less", 15], ["30 min or less", 30]]
      .forEach(([text, value]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = text;
        button.addEventListener("click", () => {
          maxMinutes = value;
          if (available.length) {
            renderSuggestions(false);
          } else {
            syncPicks();
          }
        });
        timeButtons.push([button, value]);
        timeRow.appendChild(button);
      });

    panel.appendChild(timeRow);

    const status = document.createElement("p");
    status.style.cssText = "margin:12px 0 0;font-weight:600;";

    const seeButton = makeButton("See my dishes ↓", () => {
      resultArea().scrollIntoView({ behavior: "smooth", block: "start" });
    });
    seeButton.style.display = "none";

    panel.append(status, seeButton);

    syncPicks = () => {
      pills.forEach((el, key) => styleToggle(el, available.includes(key)));
      timeButtons.forEach(([el, value]) => styleToggle(el, maxMinutes === value));

      if (available.length && lastCounts) {
        status.textContent =
          "✅ " + lastCounts.ready + " ready to cook · 🛒 " +
          lastCounts.nearly + " need one more ingredient";
        seeButton.style.display = "inline-block";
      } else {
        status.textContent = "";
        seeButton.style.display = "none";
      }
    };

    syncPicks();
    form.insertAdjacentElement("afterend", panel);
  }

  buildPicks();

  console.log("Enna Samayal v6 loaded successfully.");
})();
