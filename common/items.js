// New Experimental Items (No fillers, No questions, No randomization)
var item_list = [
  // Block 1
    {
    // 4F
    s0: '<p class="trial-stimulus">___________ | ____ | _________ | ___________ | ____________</p>',
    s1: '<p class="trial-stimulus">The gorilla | ____ | _________ | ___________ | ____________</p>',
    s2: '<p class="trial-stimulus">___________ | that | _________ | ___________ | ____________</p>',
    s3: '<p class="trial-stimulus">___________ | ____ | the bears | ___________ | ____________</p>',
    s4: '<p class="trial-stimulus">___________ | ____ | _________ | are kicking | ____________</p>',
    s5: '<p class="trial-stimulus">___________ | ____ | _________ | ___________ | is screaming</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves bears screaming</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 4,
    condition: "f"
  },
  {
    // 10B
    s0: '<p class="trial-stimulus">________ | ____ | _____ | ___________ | ______</p>',
    s1: '<p class="trial-stimulus">The duck | ____ | _____ | ___________ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | _____ | ___________ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | pokes | ___________ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _____ | the chicken | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _____ | ___________ | dances</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "b"
  },
  {
    // 12H
    s0: '<p class="trial-stimulus">________ | ____ | ___ | ____________ | ______</p>',
    s1: '<p class="trial-stimulus">The rats | ____ | ___ | ____________ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | ___ | ____________ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | tap | ____________ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___ | the squirrel | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___ | ____________ | sneeze</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 12,
    condition: "h"
  },
  {
    // 2C
    s0: '<p class="trial-stimulus">_________ | ____ | ___________ | ___________ | ___________</p>',
    s1: '<p class="trial-stimulus">The foxes | ____ | ___________ | ___________ | ___________</p>',
    s2: '<p class="trial-stimulus">_________ | that | ___________ | ___________ | ___________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the rabbits | ___________ | ___________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | ___________ | are hugging | ___________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | ___________ | ___________ | are smiling</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 2,
    condition: "c"
  },
  // Block 2
  {
    // 8B
    s0: '<p class="trial-stimulus">_______ | ____ | ______ | ________ | ____</p>',
    s1: '<p class="trial-stimulus">The pig | ____ | ______ | ________ | ____</p>',
    s2: '<p class="trial-stimulus">_______ | that | ______ | ________ | ____</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | pushes | ________ | ____</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ______ | the goat | ____</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ______ | ________ | sits</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 8,
    condition: "b"
  },
  {
    // 4E
    s0: '<p class="trial-stimulus">___________ | ____ | _________ | ____ | _______</p>',
    s1: '<p class="trial-stimulus">The gorilla | ____ | _________ | ____ | _______</p>',
    s2: '<p class="trial-stimulus">___________ | that | _________ | ____ | _______</p>',
    s3: '<p class="trial-stimulus">___________ | ____ | the bears | ____ | _______</p>',
    s4: '<p class="trial-stimulus">___________ | ____ | _________ | kick | _______</p>',
    s5: '<p class="trial-stimulus">___________ | ____ | _________ | ____ | screams</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "e"
  },
  {
    // 7D
    s0: '<p class="trial-stimulus">_______ | ____ | _________ | _________ | _______</p>',
    s1: '<p class="trial-stimulus">The cow | ____ | _________ | _________ | _______</p>',
    s2: '<p class="trial-stimulus">_______ | that | _________ | _________ | _______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | scratched | _________ | _______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _________ | the bulls | _______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _________ | _________ | laughed</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a cow laughing</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 7,
    condition: "d"
  },
  {
    // 3G
    s0: '<p class="trial-stimulus">________ | ____ | _______ | ______ | _____</p>',
    s1: '<p class="trial-stimulus">The dogs | ____ | _______ | ______ | _____</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | ______ | _____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the cat | ______ | _____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | pushed | _____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | ______ | cried</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "g"
  },
  // Block 3
  {
    // 2B
    s0: '<p class="trial-stimulus">_______ | ____ | __________ | ____ | ______</p>',
    s1: '<p class="trial-stimulus">The fox | ____ | __________ | ____ | ______</p>',
    s2: '<p class="trial-stimulus">_______ | that | __________ | ____ | ______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the rabbit | ____ | ______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | __________ | hugs | ______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | __________ | ____ | smiles</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 2,
    condition: "b"
  },
  {
    // 8I
    s0: '<p class="trial-stimulus">________ | ____ | ___________ | ________ | ___________</p>',
    s1: '<p class="trial-stimulus">The pigs | ____ | ___________ | ________ | ___________</p>',
    s2: '<p class="trial-stimulus">________ | that | ___________ | ________ | ___________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | are pushing | ________ | ___________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___________ | the goat | ___________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___________ | ________ | are sitting</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a goat sitting</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 8,
    condition: "i"
  },
  {
    // 5A
    s0: '<p class="trial-stimulus">________ | ____ | _________ | _______ | ______</p>',
    s1: '<p class="trial-stimulus">The lion | ____ | _________ | _______ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | _________ | _______ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the tiger | _______ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _________ | watched | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _________ | _______ | winked</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "a"
  },
  {
    // 12D
    s0: '<p class="trial-stimulus">_______ | ____ | ______ | _____________ | _______</p>',
    s1: '<p class="trial-stimulus">The rat | ____ | ______ | _____________ | _______</p>',
    s2: '<p class="trial-stimulus">_______ | that | ______ | _____________ | _______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | tapped | _____________ | _______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ______ | the squirrels | _______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ______ | _____________ | sneezed</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 12,
    condition: "d"
  },
  // Block 4
  {
    // 7B
    s0: '<p class="trial-stimulus">________ | ____ | _______ | _________ | _____</p>',
    s1: '<p class="trial-stimulus">The cows | ____ | _______ | _________ | _____</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | _________ | _____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | scratch | _________ | _____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | the bulls | _____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | _________ | laugh</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "b"
  },
  {
    // 1G
    s0: '<p class="trial-stimulus">__________ | ____ | _________ | ______ | ____</p>',
    s1: '<p class="trial-stimulus">The zebras | ____ | _________ | ______ | ____</p>',
    s2: '<p class="trial-stimulus">__________ | that | _________ | ______ | ____</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the horse | ______ | ____</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | _________ | chased | ____</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | _________ | ______ | fell</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "g"
  },
  {
    // 11E
    s0: '<p class="trial-stimulus">____________ | ____ | ______ | __________ | ______</p>',
    s1: '<p class="trial-stimulus">The elephant | ____ | ______ | __________ | ______</p>',
    s2: '<p class="trial-stimulus">____________ | that | ______ | __________ | ______</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | smells | __________ | ______</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | ______ | the hippos | ______</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | ______ | __________ | smiles</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "e"
  },
  {
    // 6I
    s0: '<p class="trial-stimulus">__________ | ____ | _________ | ____________ | ____________</p>',
    s1: '<p class="trial-stimulus">The wolves | ____ | _________ | ____________ | ____________</p>',
    s2: '<p class="trial-stimulus">__________ | that | _________ | ____________ | ____________</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the hyena | ____________ | ____________</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | _________ | is following | ____________</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | _________ | ____________ | are growling</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves wolves following something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 6,
    condition: "i"
  },
  // Block 5
  {
    // 8A
    s0: '<p class="trial-stimulus">________ | ____ | ______ | _________ | ___</p>',
    s1: '<p class="trial-stimulus">The pigs | ____ | ______ | _________ | ___</p>',
    s2: '<p class="trial-stimulus">________ | that | ______ | _________ | ___</p>',
    s3: '<p class="trial-stimulus">________ | ____ | pushed | _________ | ___</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ______ | the goats | ___</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ______ | _________ | sat</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves pigs sitting</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 8,
    condition: "a"
  },
  {
    // 3E
    s0: '<p class="trial-stimulus">_______ | ____ | ________ | ____ | _____</p>',
    s1: '<p class="trial-stimulus">The dog | ____ | ________ | ____ | _____</p>',
    s2: '<p class="trial-stimulus">_______ | that | ________ | ____ | _____</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the cats | ____ | _____</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ________ | push | _____</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ________ | ____ | cries</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "e"
  },
  {
    // 2H
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | ____ | _____</p>',
    s1: '<p class="trial-stimulus">The foxes | ____ | __________ | ____ | _____</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | ____ | _____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the rabbit | ____ | _____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | hugs | _____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | ____ | smile</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 2,
    condition: "h"
  },
  {
    // 7I
    s0: '<p class="trial-stimulus">________ | ____ | ______________ | ________ | ____________</p>',
    s1: '<p class="trial-stimulus">The cows | ____ | ______________ | ________ | ____________</p>',
    s2: '<p class="trial-stimulus">________ | that | ______________ | ________ | ____________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | are scratching | ________ | ____________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ______________ | the bull | ____________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ______________ | ________ | are laughing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "i"
  },
  // Block 6
  {
    // 6C
    s0: '<p class="trial-stimulus">__________ | ____ | __________ | _____________ | ____________</p>',
    s1: '<p class="trial-stimulus">The wolves | ____ | __________ | _____________ | ____________</p>',
    s2: '<p class="trial-stimulus">__________ | that | __________ | _____________ | ____________</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the hyenas | _____________ | ____________</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | __________ | are following | ____________</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | __________ | _____________ | are growling</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "c"
  },
  {
    // 1F
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | ___________ | __________</p>',
    s1: '<p class="trial-stimulus">The zebra | ____ | __________ | ___________ | __________</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | ___________ | __________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the horses | ___________ | __________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | are chasing | __________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | ___________ | is falling</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves horses chasing something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 1,
    condition: "f"
  },
  {
    // 9E
    s0: '<p class="trial-stimulus">________ | ____ | _______ | _________ | _____</p>',
    s1: '<p class="trial-stimulus">The bird | ____ | _______ | _________ | _____</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | _________ | _____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | watches | _________ | _____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | the frogs | _____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | _________ | sings</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "e"
  },
  {
    // 10G
    s0: '<p class="trial-stimulus">_________ | ____ | _____ | ___________ | ______</p>',
    s1: '<p class="trial-stimulus">The ducks | ____ | _____ | ___________ | ______</p>',
    s2: '<p class="trial-stimulus">_________ | that | _____ | ___________ | ______</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | poked | ___________ | ______</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _____ | the chicken | ______</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _____ | ___________ | danced</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "g"
  },
  // Block 7
    {
    // 4H
    s0: '<p class="trial-stimulus">____________ | ____ | ________ | _____ | ______</p>',
    s1: '<p class="trial-stimulus">The gorillas | ____ | ________ | _____ | ______</p>',
    s2: '<p class="trial-stimulus">____________ | that | ________ | _____ | ______</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | the bear | _____ | ______</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | ________ | kicks | ______</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | ________ | _____ | scream</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "h"
  },
  {
    // 12A
    s0: '<p class="trial-stimulus">________ | ____ | ______ | _____________ | _______</p>',
    s1: '<p class="trial-stimulus">The rats | ____ | ______ | _____________ | _______</p>',
    s2: '<p class="trial-stimulus">________ | that | ______ | _____________ | _______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | tapped | _____________ | _______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ______ | the squirrels | _______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ______ | _____________ | sneezed</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 12,
    condition: "a"
  },
  {
    // 8G
    s0: '<p class="trial-stimulus">________ | ____ | ______ | ________ | ___</p>',
    s1: '<p class="trial-stimulus">The pigs | ____ | ______ | ________ | ___</p>',
    s2: '<p class="trial-stimulus">________ | that | ______ | ________ | ___</p>',
    s3: '<p class="trial-stimulus">________ | ____ | pushed | ________ | ___</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ______ | the goat | ___</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ______ | ________ | sat</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 8,
    condition: "g"
  },
  {
    // 3F
    s0: '<p class="trial-stimulus">_______ | ____ | ________ | ___________ | _________</p>',
    s1: '<p class="trial-stimulus">The cat | ____ | ________ | ___________ | _________</p>',
    s2: '<p class="trial-stimulus">_______ | that | ________ | ___________ | _________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the dogs | ___________ | _________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ________ | are pushing | _________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ________ | ___________ | is crying</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a cat pushing something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 3,
    condition: "f"
  },
// Block 8
  {
    // 6H
    s0: '<p class="trial-stimulus">__________ | ____ | _________ | _______ | _____</p>',
    s1: '<p class="trial-stimulus">The wolves | ____ | _________ | _______ | _____</p>',
    s2: '<p class="trial-stimulus">__________ | that | _________ | _______ | _____</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the hyena | _______ | _____</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | _________ | follows | _____</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | _________ | _______ | growl</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "h"
  },
  {
    // 10D
    s0: '<p class="trial-stimulus">________ | ____ | _____ | ____________ | ______</p>',
    s1: '<p class="trial-stimulus">The duck | ____ | _____ | ____________ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | _____ | ____________ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | poked | ____________ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _____ | the chickens | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _____ | ____________ | danced</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a duck being poked</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 10,
    condition: "d"
  },
  {
    // 5I
    s0: '<p class="trial-stimulus">_________ | ____ | _________ | ___________ | ___________</p>',
    s1: '<p class="trial-stimulus">The lions | ____ | _________ | ___________ | ___________</p>',
    s2: '<p class="trial-stimulus">_________ | that | _________ | ___________ | ___________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the tiger | ___________ | ___________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _________ | is watching | ___________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _________ | ___________ | are winking</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "i"
  },
  {
    // 9C
    s0: '<p class="trial-stimulus">________ | ____ | ___________ | ________ | __________</p>',
    s1: '<p class="trial-stimulus">The bird | ____ | ___________ | ________ | __________</p>',
    s2: '<p class="trial-stimulus">________ | that | ___________ | ________ | __________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | is watching | ________ | __________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___________ | the frog | __________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___________ | ________ | is singing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "c"
  },
// Block 9
  {
    // 1A
    s0: '<p class="trial-stimulus">_________ | ____ | _________ | ______ | ____</p>',
    s1: '<p class="trial-stimulus">The zebra | ____ | _________ | ______ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | _________ | ______ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the horse | ______ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _________ | chased | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _________ | ______ | fell</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "a"
  },
  {
    // 4D
    s0: '<p class="trial-stimulus">___________ | ____ | _________ | ______ | ________</p>',
    s1: '<p class="trial-stimulus">The gorilla | ____ | _________ | ______ | ________</p>',
    s2: '<p class="trial-stimulus">___________ | that | _________ | ______ | ________</p>',
    s3: '<p class="trial-stimulus">___________ | ____ | the bears | ______ | ________</p>',
    s4: '<p class="trial-stimulus">___________ | ____ | _________ | kicked | ________</p>',
    s5: '<p class="trial-stimulus">___________ | ____ | _________ | ______ | screamed</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "d"
  },
  {
    // 12F
    s0: '<p class="trial-stimulus">_______ | ____ | __________ | _____________ | ___________</p>',
    s1: '<p class="trial-stimulus">The rat | ____ | __________ | _____________ | ___________</p>',
    s2: '<p class="trial-stimulus">_______ | that | __________ | _____________ | ___________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | is tapping | _____________ | ___________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | __________ | the squirrels | ___________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | __________ | _____________ | is sneezing</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a rat sneezing</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 12,
    condition: "f"
  },
  {
    // 7C
    s0: '<p class="trial-stimulus">_______ | ____ | _____________ | ________ | ___________</p>',
    s1: '<p class="trial-stimulus">The cow | ____ | _____________ | ________ | ___________</p>',
    s2: '<p class="trial-stimulus">_______ | that | _____________ | ________ | ___________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | is scratching | ________ | ___________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _____________ | the bull | ___________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _____________ | ________ | is laughing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "c"
  },
// Block 10
  {
    // 5D
    s0: '<p class="trial-stimulus">________ | ____ | __________ | _______ | ______</p>',
    s1: '<p class="trial-stimulus">The lion | ____ | __________ | _______ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | __________ | _______ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the tigers | _______ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | __________ | watched | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | __________ | _______ | winked</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves tigers watching something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 5,
    condition: "d"
  },
  {
    // 10E
    s0: '<p class="trial-stimulus">________ | ____ | _____ | ____________ | ______</p>',
    s1: '<p class="trial-stimulus">The duck | ____ | _____ | ____________ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | _____ | ____________ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | pokes | ____________ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _____ | the chickens | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _____ | ____________ | dances</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "e"
  },
  {
    // 11G
    s0: '<p class="trial-stimulus">_____________ | ____ | _______ | _________ | ______</p>',
    s1: '<p class="trial-stimulus">The elephants | ____ | _______ | _________ | ______</p>',
    s2: '<p class="trial-stimulus">_____________ | that | _______ | _________ | ______</p>',
    s3: '<p class="trial-stimulus">_____________ | ____ | smelled | _________ | ______</p>',
    s4: '<p class="trial-stimulus">_____________ | ____ | _______ | the hippo | ______</p>',
    s5: '<p class="trial-stimulus">_____________ | ____ | _______ | _________ | smiled</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "g"
  },
  {
    // 1I
    s0: '<p class="trial-stimulus">__________ | ____ | _________ | __________ | ___________</p>',
    s1: '<p class="trial-stimulus">The zebras | ____ | _________ | __________ | ___________</p>',
    s2: '<p class="trial-stimulus">__________ | that | _________ | __________ | ___________</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the horse | __________ | ___________</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | _________ | is chasing | ___________</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | _________ | __________ | are falling</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "i"
  },
// Block 11
  {
    // 3H
    s0: '<p class="trial-stimulus">________ | ____ | _______ | ______ | ___</p>',
    s1: '<p class="trial-stimulus">The dogs | ____ | _______ | ______ | ___</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | ______ | ___</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the cat | ______ | ___</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | pushes | ___</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | ______ | cry</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "h"
  },
  {
    // 8F
    s0: '<p class="trial-stimulus">_______ | ____ | __________ | _________ | __________</p>',
    s1: '<p class="trial-stimulus">The pig | ____ | __________ | _________ | __________</p>',
    s2: '<p class="trial-stimulus">_______ | that | __________ | _________ | __________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | is pushing | _________ | __________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | __________ | the goats | __________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | __________ | _________ | is sitting</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 8,
    condition: "f"
  },
  {
    // 6A
    s0: '<p class="trial-stimulus">________ | ____ | _________ | ________ | _______</p>',
    s1: '<p class="trial-stimulus">The wolf | ____ | _________ | ________ | _______</p>',
    s2: '<p class="trial-stimulus">________ | that | _________ | ________ | _______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the hyena | ________ | _______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _________ | followed | _______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _________ | ________ | growled</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a hyena growling</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 6,
    condition: "a"
  },
  {
    // 10C
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | ____________ | ___________</p>',
    s1: '<p class="trial-stimulus">The ducks | ____ | __________ | ____________ | ___________</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | ____________ | ___________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | are poking | ____________ | ___________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | the chickens | ___________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | ____________ | are dancing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "c"
  },
// Block 12
  {
    // 12B
    s0: '<p class="trial-stimulus">_______ | ____ | ____ | ____________ | _______</p>',
    s1: '<p class="trial-stimulus">The rat | ____ | ____ | ____________ | _______</p>',
    s2: '<p class="trial-stimulus">_______ | that | ____ | ____________ | _______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | taps | ____________ | _______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ____ | the squirrel | _______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ____ | ____________ | sneezes</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a squirrel being tapped</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 12,
    condition: "b"
  },
  {    
    // 5F
    s0: '<p class="trial-stimulus">________ | ____ | __________ | ____________ | __________</p>',
    s1: '<p class="trial-stimulus">The lion | ____ | __________ | ____________ | __________</p>',
    s2: '<p class="trial-stimulus">________ | that | __________ | ____________ | __________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the tigers | ____________ | __________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | __________ | are watching | __________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | __________ | ____________ | is winking</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "f"
  },
  {
    // 11D
    s0: '<p class="trial-stimulus">____________ | ____ | _______ | __________ | ______</p>',
    s1: '<p class="trial-stimulus">The elephant | ____ | _______ | __________ | ______</p>',
    s2: '<p class="trial-stimulus">____________ | that | _______ | __________ | ______</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | smelled | __________ | ______</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | _______ | the hippos | ______</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | _______ | __________ | smiled</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "d"
  },
  {
    // 1Cs
    s0: '<p class="trial-stimulus">_________ | ____ | _________ | __________ | __________</p>',
    s1: '<p class="trial-stimulus">The zebra | ____ | _________ | __________ | __________</p>',
    s2: '<p class="trial-stimulus">_________ | that | _________ | __________ | __________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the horse | __________ | __________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _________ | is chasing | __________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _________ | __________ | is falling</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "c"
  },
// Block 13
  {
    // 2A
    s0: '<p class="trial-stimulus">_________ | ____ | ___________ | ______ | ______</p>',
    s1: '<p class="trial-stimulus">The foxes | ____ | ___________ | ______ | ______</p>',
    s2: '<p class="trial-stimulus">_________ | that | ___________ | ______ | ______</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the rabbits | ______ | ______</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | ___________ | hugged | ______</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | ___________ | ______ | smiled</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves foxes hugging something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 2,
    condition: "a"
  },
  {
    // 9H
    s0: '<p class="trial-stimulus">_________ | ____ | _____ | ________ | ____</p>',
    s1: '<p class="trial-stimulus">The birds | ____ | _____ | ________ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | _____ | ________ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | watch | ________ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _____ | the frog | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _____ | ________ | sing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "h"
  },
  {
    // 10F
    s0: '<p class="trial-stimulus">________ | ____ | _________ | ____________ | __________</p>',
    s1: '<p class="trial-stimulus">The duck | ____ | _________ | ____________ | __________</p>',
    s2: '<p class="trial-stimulus">________ | that | _________ | ____________ | __________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | is poking | ____________ | __________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _________ | the chickens | __________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _________ | ____________ | is dancing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "f"
  },
  {
    // 4I
    s0: '<p class="trial-stimulus">____________ | ____ | ________ | __________ | _____________</p>',
    s1: '<p class="trial-stimulus">The gorillas | ____ | ________ | __________ | _____________</p>',
    s2: '<p class="trial-stimulus">____________ | that | ________ | __________ | _____________</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | the bear | __________ | _____________</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | ________ | is kicking | _____________</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | ________ | __________ | are screaming</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "i"
  },
// Block 14
  {
    // 7G
    s0: '<p class="trial-stimulus">________ | ____ | _________ | ________ | _______</p>',
    s1: '<p class="trial-stimulus">The cows | ____ | _________ | ________ | _______</p>',
    s2: '<p class="trial-stimulus">________ | that | _________ | ________ | _______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | scratched | ________ | _______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _________ | the bull | _______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _________ | ________ | laughed</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "g"
  },
  {
    // 1B
    s0: '<p class="trial-stimulus">__________ | ____ | __________ | _____ | ____</p>',
    s1: '<p class="trial-stimulus">The zebras | ____ | __________ | _____ | ____</p>',
    s2: '<p class="trial-stimulus">__________ | that | __________ | _____ | ____</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the horses | _____ | ____</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | __________ | chase | ____</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | __________ | _____ | fall</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "b"
  },
  {
    // 6E
    s0: '<p class="trial-stimulus">________ | ____ | __________ | ______ | ______</p>',
    s1: '<p class="trial-stimulus">The wolf | ____ | __________ | ______ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | __________ | ______ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the hyenas | ______ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | __________ | follow | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | __________ | ______ | growls</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "e"
  },
  {
    // 11I
    s0: '<p class="trial-stimulus">_____________ | ____ | ____________ | _________ | ___________</p>',
    s1: '<p class="trial-stimulus">The elephants | ____ | ____________ | _________ | ___________</p>',
    s2: '<p class="trial-stimulus">_____________ | that | ____________ | _________ | ___________</p>',
    s3: '<p class="trial-stimulus">_____________ | ____ | are smelling | _________ | ___________</p>',
    s4: '<p class="trial-stimulus">_____________ | ____ | ____________ | the hippo | ___________</p>',
    s5: '<p class="trial-stimulus">_____________ | ____ | ____________ | _________ | are smiling</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves elephants smiling</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 11,
    condition: "i"
  },
// Block 15
  {
    // 9F
    s0: '<p class="trial-stimulus">________ | ____ | ___________ | _________ | __________</p>',
    s1: '<p class="trial-stimulus">The bird | ____ | ___________ | _________ | __________</p>',
    s2: '<p class="trial-stimulus">________ | that | ___________ | _________ | __________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | is watching | _________ | __________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___________ | the frogs | __________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___________ | _________ | is singing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "f"
  },
  {
    // 5E
    s0: '<p class="trial-stimulus">________ | ____ | __________ | _____ | _____</p>',
    s1: '<p class="trial-stimulus">The lion | ____ | __________ | _____ | _____</p>',
    s2: '<p class="trial-stimulus">________ | that | __________ | _____ | _____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the tigers | _____ | _____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | __________ | watch | _____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | __________ | _____ | winks</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "e"
  },
  {
    // 12I
    s0: '<p class="trial-stimulus">________ | ____ | ___________ | ____________ | ____________</p>',
    s1: '<p class="trial-stimulus">The rats | ____ | ___________ | ____________ | ____________</p>',
    s2: '<p class="trial-stimulus">________ | that | ___________ | ____________ | ____________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | are tapping | ____________ | ____________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___________ | the squirrel | ____________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___________ | ____________ | are sneezing</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves rats being tapped</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // False
    item_list: null,
    item_id: 12,
    condition: "i"
  },
  {
    // 3A
    s0: '<p class="trial-stimulus">_______ | ____ | _______ | ______ | _____</p>',
    s1: '<p class="trial-stimulus">The dog | ____ | _______ | ______ | _____</p>',
    s2: '<p class="trial-stimulus">_______ | that | _______ | ______ | _____</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the cat | ______ | _____</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _______ | pushed | _____</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _______ | ______ | cried</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "a"
  },
// Block 16
  {
    // 2D
    s0: '<p class="trial-stimulus">_______ | ____ | ___________ | ______ | ______</p>',
    s1: '<p class="trial-stimulus">The fox | ____ | ___________ | ______ | ______</p>',
    s2: '<p class="trial-stimulus">_______ | that | ___________ | ______ | ______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the rabbits | ______ | ______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ___________ | hugged | ______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ___________ | ______ | smiled</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves rabbits hugging something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 2,
    condition: "d"
  },
  {
    // 8C
    s0: '<p class="trial-stimulus">________ | ____ | ___________ | _________ | ___________</p>',
    s1: '<p class="trial-stimulus">The pigs | ____ | ___________ | _________ | ___________</p>',
    s2: '<p class="trial-stimulus">________ | that | ___________ | _________ | ___________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | are pushing | _________ | ___________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___________ | the goats | ___________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___________ | _________ | are sitting</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 8,
    condition: "c"
  },
  {
    // 9A
    s0: '<p class="trial-stimulus">________ | ____ | _______ | ________ | ____</p>',
    s1: '<p class="trial-stimulus">The bird | ____ | _______ | ________ | ____</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | ________ | ____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | watched | ________ | ____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | the frog | ____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | ________ | sang</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "a"
  },
  {
    // 5H
    s0: '<p class="trial-stimulus">_________ | ____ | _________ | _______ | ____</p>',
    s1: '<p class="trial-stimulus">The lions | ____ | _________ | _______ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | _________ | _______ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the tiger | _______ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _________ | watches | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _________ | _______ | wink</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "h"
  },
// Block 17
  {
    // 12C
    s0: '<p class="trial-stimulus">________ | ____ | ___________ | _____________ | ____________</p>',
    s1: '<p class="trial-stimulus">The rats | ____ | ___________ | _____________ | ____________</p>',
    s2: '<p class="trial-stimulus">________ | that | ___________ | _____________ | ____________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | are tapping | _____________ | ____________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ___________ | the squirrels | ____________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ___________ | _____________ | are sneezing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 12,
    condition: "c"
  },
  {
    // 7H
    s0: '<p class="trial-stimulus">________ | ____ | _______ | ________ | _____</p>',
    s1: '<p class="trial-stimulus">The cows | ____ | _______ | ________ | _____</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | ________ | _____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | scratch | ________ | _____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | the bull | _____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | ________ | laugh</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "h"
  },
  {
    // 4G
    s0: '<p class="trial-stimulus">____________ | ____ | ________ | ______ | ________</p>',
    s1: '<p class="trial-stimulus">The gorillas | ____ | ________ | ______ | ________</p>',
    s2: '<p class="trial-stimulus">____________ | that | ________ | ______ | ________</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | the bear | ______ | ________</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | ________ | kicked | ________</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | ________ | ______ | screamed</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a bear screaming</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 4,
    condition: "g"
  },
  {
    // 6B
    s0: '<p class="trial-stimulus">________ | ____ | _________ | _______ | ______</p>',
    s1: '<p class="trial-stimulus">The wolf | ____ | _________ | _______ | ______</p>',
    s2: '<p class="trial-stimulus">________ | that | _________ | _______ | ______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the hyena | _______ | ______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _________ | follows | ______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _________ | _______ | growls</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "b"
  },
// Block 18
  {
    // Mismatch: SP - None - 9
    s0: '<p class="trial-stimulus">________ | ____ | _______ | _________ | ____</p>',
    s1: '<p class="trial-stimulus">The bird | ____ | _______ | _________ | ____</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | _________ | ____</p>',
    s3: '<p class="trial-stimulus">________ | ____ | watched | _________ | ____</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | the frogs | ____</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | _________ | sang</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a bird singing</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 9,
    condition: "d"
  },
  {
    // 5B
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | _____ | ____</p>',
    s1: '<p class="trial-stimulus">The lions | ____ | __________ | _____ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | _____ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the tigers | _____ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | watch | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | _____ | wink</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "b"
  },
  {
    // 1E
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | _____ | _____</p>',
    s1: '<p class="trial-stimulus">The zebra | ____ | __________ | _____ | _____</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | _____ | _____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the horses | _____ | _____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | chase | _____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | _____ | falls</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "e"
  },
  {
    // 12G
    s0: '<p class="trial-stimulus">________ | ____ | ______ | ____________ | _______</p>',
    s1: '<p class="trial-stimulus">The rats | ____ | ______ | ____________ | _______</p>',
    s2: '<p class="trial-stimulus">________ | that | ______ | ____________ | _______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | tapped | ____________ | _______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ______ | the squirrel | _______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ______ | ____________ | sneezed</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 12,
    condition: "g"
  },
// Block 19
  {
    // 3D
    s0: '<p class="trial-stimulus">_______ | ____ | ________ | ______ | _____</p>',
    s1: '<p class="trial-stimulus">The dog | ____ | ________ | ______ | _____</p>',
    s2: '<p class="trial-stimulus">_______ | that | ________ | ______ | _____</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the cats | ______ | _____</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ________ | pushed | _____</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ________ | ______ | cried</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "d"
  },
  {
    // 11H
    s0: '<p class="trial-stimulus">_____________ | ____ | _____ | _________ | _____</p>',
    s1: '<p class="trial-stimulus">The elephants | ____ | _____ | _________ | _____</p>',
    s2: '<p class="trial-stimulus">_____________ | that | _____ | _________ | _____</p>',
    s3: '<p class="trial-stimulus">_____________ | ____ | smell | _________ | _____</p>',
    s4: '<p class="trial-stimulus">_____________ | ____ | _____ | the hippo | _____</p>',
    s5: '<p class="trial-stimulus">_____________ | ____ | _____ | _________ | smile</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "h"
  },
  {
    // 7A
    s0: '<p class="trial-stimulus">_______ | ____ | _________ | ________ | _______</p>',
    s1: '<p class="trial-stimulus">The cow | ____ | _________ | ________ | _______</p>',
    s2: '<p class="trial-stimulus">_______ | that | _________ | ________ | _______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | scratched | ________ | _______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _________ | the bull | _______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _________ | ________ | laughed</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "a"
  },
  {
    // 2F
    s0: '<p class="trial-stimulus">_______ | ____ | ___________ | ___________ | __________</p>',
    s1: '<p class="trial-stimulus">The fox | ____ | ___________ | ___________ | __________</p>',
    s2: '<p class="trial-stimulus">_______ | that | ___________ | ___________ | __________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the rabbits | ___________ | __________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ___________ | are hugging | __________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ___________ | ___________ | is smiling</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a fox smiling</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 2,
    condition: "f"
  },
// Block 20
  {
    // 4B
    s0: '<p class="trial-stimulus">___________ | ____ | ________ | _____ | _______</p>',
    s1: '<p class="trial-stimulus">The gorilla | ____ | ________ | _____ | _______</p>',
    s2: '<p class="trial-stimulus">___________ | that | ________ | _____ | _______</p>',
    s3: '<p class="trial-stimulus">___________ | ____ | the bear | _____ | _______</p>',
    s4: '<p class="trial-stimulus">___________ | ____ | ________ | kicks | _______</p>',
    s5: '<p class="trial-stimulus">___________ | ____ | ________ | _____ | screams</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "b"
  },
  {
    // 8H
    s0: '<p class="trial-stimulus">________ | ____ | ____ | ________ | ___</p>',
    s1: '<p class="trial-stimulus">The pigs | ____ | ____ | ________ | ___</p>',
    s2: '<p class="trial-stimulus">________ | that | ____ | ________ | ___</p>',
    s3: '<p class="trial-stimulus">________ | ____ | push | ________ | ___</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ____ | the goat | ___</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ____ | ________ | sit</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves pigs pushing something</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 8,
    condition: "h"
  },
  {
    // 11A
    s0: '<p class="trial-stimulus">____________ | ____ | _______ | _________ | ______</p>',
    s1: '<p class="trial-stimulus">The elephant | ____ | _______ | _________ | ______</p>',
    s2: '<p class="trial-stimulus">____________ | that | _______ | _________ | ______</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | smelled | _________ | ______</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | _______ | the hippo | ______</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | _______ | _________ | smiled</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "a"
  },
  {
    // 6F
    s0: '<p class="trial-stimulus">________ | ____ | __________ | _____________ | ___________</p>',
    s1: '<p class="trial-stimulus">The wolf | ____ | __________ | _____________ | ___________</p>',
    s2: '<p class="trial-stimulus">________ | that | __________ | _____________ | ___________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the hyenas | _____________ | ___________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | __________ | are following | ___________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | __________ | _____________ | is growling</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "f"
  },
// Block 21
  {
    // 2E
    s0: '<p class="trial-stimulus">_______ | ____ | ___________ | ___ | ______</p>',
    s1: '<p class="trial-stimulus">The fox | ____ | ___________ | ___ | ______</p>',
    s2: '<p class="trial-stimulus">_______ | that | ___________ | ___ | ______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the rabbits | ___ | ______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ___________ | hug | ______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ___________ | ___ | smiles</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 2,
    condition: "e"
  },
  {
    // 9B
    s0: '<p class="trial-stimulus">_________ | ____ | _____ | _________ | ____</p>',
    s1: '<p class="trial-stimulus">The birds | ____ | _____ | _________ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | _____ | _________ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | watch | _________ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _____ | the frogs | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _____ | _________ | sing</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves birds singing</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 9,
    condition: "b"
  },
  {
    // 7F
    s0: '<p class="trial-stimulus">_______ | ____ | _____________ | _________ | ___________</p>',
    s1: '<p class="trial-stimulus">The cow | ____ | _____________ | _________ | ___________</p>',
    s2: '<p class="trial-stimulus">_______ | that | _____________ | _________ | ___________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | is scratching | _________ | ___________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _____________ | the bulls | ___________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _____________ | _________ | is laughing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 7,
    condition: "f"
  },
  {
    // 3I
    s0: '<p class="trial-stimulus">________ | ____ | _______ | __________ | __________</p>',
    s1: '<p class="trial-stimulus">The dogs | ____ | _______ | __________ | __________</p>',
    s2: '<p class="trial-stimulus">________ | that | _______ | __________ | __________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the cat | __________ | __________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _______ | is pushing | __________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _______ | __________ | are crying</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "i"
  },
// Block 22
  {
    // 10A
    s0: '<p class="trial-stimulus">_________ | ____ | _____ | ____________ | ______</p>',
    s1: '<p class="trial-stimulus">The ducks | ____ | _____ | ____________ | ______</p>',
    s2: '<p class="trial-stimulus">_________ | that | _____ | ____________ | ______</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | poked | ____________ | ______</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _____ | the chickens | ______</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _____ | ____________ | danced</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "a"
  },
  {
    // 4C
    s0: '<p class="trial-stimulus">____________ | ____ | _________ | ___________ | _____________</p>',
    s1: '<p class="trial-stimulus">The gorillas | ____ | _________ | ___________ | _____________</p>',
    s2: '<p class="trial-stimulus">____________ | that | _________ | ___________ | _____________</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | the bears | ___________ | _____________</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | _________ | are kicking | _____________</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | _________ | ___________ | are screaming</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "c"
  },
  {
    // 9I
    s0: '<p class="trial-stimulus">_________ | ____ | ____________ | ________ | ___________</p>',
    s1: '<p class="trial-stimulus">The birds | ____ | ____________ | ________ | ___________</p>',
    s2: '<p class="trial-stimulus">_________ | that | ____________ | ________ | ___________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | are watching | ________ | ___________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | ____________ | the frog | ___________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | ____________ | ________ | are singing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "i"
  },
  {
    // 1D
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | ______ | ____</p>',
    s1: '<p class="trial-stimulus">The zebra | ____ | __________ | ______ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | ______ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the horses | ______ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | chased | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | ______ | fell</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves horses falling</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 1,
    condition: "d"
  },
// Block 23
  {
    // 5G
    s0: '<p class="trial-stimulus">_________ | ____ | _________ | _______ | ______</p>',
    s1: '<p class="trial-stimulus">The lions | ____ | _________ | _______ | ______</p>',
    s2: '<p class="trial-stimulus">_________ | that | _________ | _______ | ______</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the tiger | _______ | ______</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _________ | watched | ______</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _________ | _______ | winked</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a tiger winking</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 5,
    condition: "g"
  },
  {
    // 11B
    s0: '<p class="trial-stimulus">_____________ | ____ | _____ | __________ | _____</p>',
    s1: '<p class="trial-stimulus">The elephants | ____ | _____ | __________ | _____</p>',
    s2: '<p class="trial-stimulus">_____________ | that | _____ | __________ | _____</p>',
    s3: '<p class="trial-stimulus">_____________ | ____ | smell | __________ | _____</p>',
    s4: '<p class="trial-stimulus">_____________ | ____ | _____ | the hippos | _____</p>',
    s5: '<p class="trial-stimulus">_____________ | ____ | _____ | __________ | smile</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "b"
  },
  {
    // 10I
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | ___________ | ___________</p>',
    s1: '<p class="trial-stimulus">The ducks | ____ | __________ | ___________ | ___________</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | ___________ | ___________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | are poking | ___________ | ___________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | the chicken | ___________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | ___________ | are dancing</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "i"
  },
  {
    // 6D
    s0: '<p class="trial-stimulus">________ | ____ | __________ | ________ | _______</p>',
    s1: '<p class="trial-stimulus">The wolf | ____ | __________ | ________ | _______</p>',
    s2: '<p class="trial-stimulus">________ | that | __________ | ________ | _______</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the hyenas | ________ | _______</p>',
    s4: '<p class="trial-stimulus">________ | ____ | __________ | followed | _______</p>',
    s5: '<p class="trial-stimulus">________ | ____ | __________ | ________ | growled</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "d"
  },
// Block 24
  {
    // 8E
    s0: '<p class="trial-stimulus">_______ | ____ | ______ | _________ | ____</p>',
    s1: '<p class="trial-stimulus">The pig | ____ | ______ | _________ | ____</p>',
    s2: '<p class="trial-stimulus">_______ | that | ______ | _________ | ____</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | pushes | _________ | ____</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ______ | the goats | ____</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ______ | _________ | sits</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 8,
    condition: "e"
  },
  {
    // 3B
    s0: '<p class="trial-stimulus">________ | ____ | ________ | ____ | ___</p>',
    s1: '<p class="trial-stimulus">The dogs | ____ | ________ | ____ | ___</p>',
    s2: '<p class="trial-stimulus">________ | that | ________ | ____ | ___</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the cats | ____ | ___</p>',
    s4: '<p class="trial-stimulus">________ | ____ | ________ | push | ___</p>',
    s5: '<p class="trial-stimulus">________ | ____ | ________ | ____ | cry</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves dogs crying</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 3,
    condition: "b"
  },
  {
    // 2G
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | ______ | ______</p>',
    s1: '<p class="trial-stimulus">The foxes | ____ | __________ | ______ | ______</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | ______ | ______</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the rabbit | ______ | ______</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | hugged | ______</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | ______ | smiled</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 2,
    condition: "g"
  },
  {
    // 11C
    s0: '<p class="trial-stimulus">____________ | ____ | ___________ | _________ | __________</p>',
    s1: '<p class="trial-stimulus">The elephant | ____ | ___________ | _________ | __________</p>',
    s2: '<p class="trial-stimulus">____________ | that | ___________ | _________ | __________</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | is smelling | _________ | __________</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | ___________ | the hippo | __________</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | ___________ | _________ | is smiling</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "c"
  },
// Block 25
  {
    // 12E
    s0: '<p class="trial-stimulus">_______ | ____ | ____ | _____________ | _______</p>',
    s1: '<p class="trial-stimulus">The rat | ____ | ____ | _____________ | _______</p>',
    s2: '<p class="trial-stimulus">_______ | that | ____ | _____________ | _______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | taps | _____________ | _______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ____ | the squirrels | _______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ____ | _____________ | sneezes</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves squirrels sneezing</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: 12,
    condition: "e"
  },
  {
    // 5C
    s0: '<p class="trial-stimulus">________ | ____ | _________ | ___________ | __________</p>',
    s1: '<p class="trial-stimulus">The lion | ____ | _________ | ___________ | __________</p>',
    s2: '<p class="trial-stimulus">________ | that | _________ | ___________ | __________</p>',
    s3: '<p class="trial-stimulus">________ | ____ | the tiger | ___________ | __________</p>',
    s4: '<p class="trial-stimulus">________ | ____ | _________ | is watching | __________</p>',
    s5: '<p class="trial-stimulus">________ | ____ | _________ | ___________ | is winking</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 5,
    condition: "c"
  },
  {
    // 4A 
    s0: '<p class="trial-stimulus">____________ | ____ | _________ | ______ | ________</p>',
    s1: '<p class="trial-stimulus">The gorillas | ____ | _________ | ______ | ________</p>',
    s2: '<p class="trial-stimulus">____________ | that | _________ | ______ | ________</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | the bears | ______ | ________</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | _________ | kicked | ________</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | _________ | ______ | screamed</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 4,
    condition: "a"
  },
  {
    // 8D
    s0: '<p class="trial-stimulus">_______ | ____ | ______ | _________ | ___</p>',
    s1: '<p class="trial-stimulus">The pig | ____ | ______ | _________ | ___</p>',
    s2: '<p class="trial-stimulus">_______ | that | ______ | _________ | ___</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | pushed | _________ | ___</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | ______ | the goats | ___</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | ______ | _________ | sat</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 8,
    condition: "d"
  },
// Block 26
 {
    // 6G
    s0: '<p class="trial-stimulus">__________ | ____ | _________ | ________ | _______</p>',
    s1: '<p class="trial-stimulus">The wolves | ____ | _________ | ________ | _______</p>',
    s2: '<p class="trial-stimulus">__________ | that | _________ | ________ | _______</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the hyena | ________ | _______</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | _________ | followed | _______</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | _________ | ________ | growled</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 6,
    condition: "g"
  },
  {
    // 10H
    s0: '<p class="trial-stimulus">_________ | ____ | ____ | ___________ | _____</p>',
    s1: '<p class="trial-stimulus">The ducks | ____ | ____ | ___________ | _____</p>',
    s2: '<p class="trial-stimulus">_________ | that | ____ | ___________ | _____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | poke | ___________ | _____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | ____ | the chicken | _____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | ____ | ___________ | dance</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 10,
    condition: "h"
  },
  {
    // 3C
    s0: '<p class="trial-stimulus">_______ | ____ | _______ | __________ | _________</p>',
    s1: '<p class="trial-stimulus">The dog | ____ | _______ | __________ | _________</p>',
    s2: '<p class="trial-stimulus">_______ | that | _______ | __________ | _________</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | the cat | __________ | _________</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _______ | is pushing | _________</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _______ | __________ | is crying</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 3,
    condition: "c"
  },
  {
    // 7E
    s0: '<p class="trial-stimulus">_______ | ____ | _________ | _________ | ______</p>',
    s1: '<p class="trial-stimulus">The cow | ____ | _________ | _________ | ______</p>',
    s2: '<p class="trial-stimulus">_______ | that | _________ | _________ | ______</p>',
    s3: '<p class="trial-stimulus">_______ | ____ | scratches | _________ | ______</p>',
    s4: '<p class="trial-stimulus">_______ | ____ | _________ | the bulls | ______</p>',
    s5: '<p class="trial-stimulus">_______ | ____ | _________ | _________ | laughs</p>',
    item_type: "fill_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves bulls being scratched</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 7,
    condition: "e"
  },
// Block 27
  {
    // 9G
    s0: '<p class="trial-stimulus">_________ | ____ | _______ | ________ | ____</p>',
    s1: '<p class="trial-stimulus">The birds | ____ | _______ | ________ | ____</p>',
    s2: '<p class="trial-stimulus">_________ | that | _______ | ________ | ____</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | watched | ________ | ____</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | _______ | the frog | ____</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | _______ | ________ | sang</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 9,
    condition: "g"
  },
  {
    // 2I
    s0: '<p class="trial-stimulus">_________ | ____ | __________ | __________ | ___________</p>',
    s1: '<p class="trial-stimulus">The foxes | ____ | __________ | __________ | ___________</p>',
    s2: '<p class="trial-stimulus">_________ | that | __________ | __________ | ___________</p>',
    s3: '<p class="trial-stimulus">_________ | ____ | the rabbit | __________ | ___________</p>',
    s4: '<p class="trial-stimulus">_________ | ____ | __________ | is hugging | ___________</p>',
    s5: '<p class="trial-stimulus">_________ | ____ | __________ | __________ | are smiling</p>',
    item_type: "exp_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves foxes smiling</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: 2,
    condition: "i"
  },
  {
    // 1H
    s0: '<p class="trial-stimulus">__________ | ____ | _________ | ______ | ____</p>',
    s1: '<p class="trial-stimulus">The zebras | ____ | _________ | ______ | ____</p>',
    s2: '<p class="trial-stimulus">__________ | that | _________ | ______ | ____</p>',
    s3: '<p class="trial-stimulus">__________ | ____ | the horse | ______ | ____</p>',
    s4: '<p class="trial-stimulus">__________ | ____ | _________ | chases | ____</p>',
    s5: '<p class="trial-stimulus">__________ | ____ | _________ | ______ | fall</p>',
    item_type: "exp_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 1,
    condition: "h"
  },
  {
    // 11F
    s0: '<p class="trial-stimulus">____________ | ____ | ___________ | __________ | __________</p>',
    s1: '<p class="trial-stimulus">The elephant | ____ | ___________ | __________ | __________</p>',
    s2: '<p class="trial-stimulus">____________ | that | ___________ | __________ | __________</p>',
    s3: '<p class="trial-stimulus">____________ | ____ | is smelling | __________ | __________</p>',
    s4: '<p class="trial-stimulus">____________ | ____ | ___________ | the hippos | __________</p>',
    s5: '<p class="trial-stimulus">____________ | ____ | ___________ | __________ | is smiling</p>',
    item_type: "fill_item",
    question: false,
    correct_answer: 1,
    item_list: null,
    item_id: 11,
    condition: "f"
  },
];

// Practice Items
var pr_list = [
  {
    s0: '<p class="trial-stimulus">___________ | ____ | ____________ | ___________ | _________</p>',
    s1: '<p class="trial-stimulus">The teacher | ____ | ____________ | ___________ | _________</p>',
    s2: '<p class="trial-stimulus">___________ | gave | ____________ | ___________ | _________</p>',
    s3: '<p class="trial-stimulus">___________ | ____ | the students | ___________ | _________</p>',
    s4: '<p class="trial-stimulus">___________ | ____ | ____________ | their exams | _________</p>',
    s5: '<p class="trial-stimulus">___________ | ____ | ____________ | ___________ | yesterday</p>',
    item_type: "pr_item",
    question: false,
    correct_answer: 0,
    item_list: null,
    item_id: null,
    condition: null,
  },
  {
    s0: '<p class="trial-stimulus">__________ | ___ | ________ | ____________ | _________</p>',
    s1: '<p class="trial-stimulus">My brother | ___ | ________ | ____________ | _________</p>',
    s2: '<p class="trial-stimulus">__________ | put | ________ | ____________ | _________</p>',
    s3: '<p class="trial-stimulus">__________ | ___ | the keys | ____________ | _________</p>',
    s4: '<p class="trial-stimulus">__________ | ___ | ________ | on the table | _________</p>',
    s5: '<p class="trial-stimulus">__________ | ___ | ________ | ____________ | carefully</p>',
    item_type: "pr_item",
    question: false,
    correct_answer: 0,
    item_list: null,
    item_id: null,
    condition: null,
  },
  {
    s0: '<p class="trial-stimulus">___ | ____ | __________ | _____________ | _________</p>',
    s1: '<p class="trial-stimulus">She | ____ | __________ | _____________ | _________</p>',
    s2: '<p class="trial-stimulus">___ | sent | __________ | _____________ | _________</p>',
    s3: '<p class="trial-stimulus">___ | ____ | her friend | _____________ | _________</p>',
    s4: '<p class="trial-stimulus">___ | ____ | __________ | a long letter | _________</p>',
    s5: '<p class="trial-stimulus">___ | ____ | __________ | _____________ | last week</p>',
    item_type: "pr_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves a friend receiving a letter</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "f", // True
    item_list: null,
    item_id: null,
    condition: null,
  },
  {
    s0: '<p class="trial-stimulus">____ | _______ | ___ | ____________ | ___________</p>',
    s1: '<p class="trial-stimulus">They | _______ | ___ | ____________ | ___________</p>',
    s2: '<p class="trial-stimulus">____ | elected | ___ | ____________ | ___________</p>',
    s3: '<p class="trial-stimulus">____ | _______ | him | ____________ | ___________</p>',
    s4: '<p class="trial-stimulus">____ | _______ | ___ | team captain | ___________</p>',
    s5: '<p class="trial-stimulus">____ | _______ | ___ | ____________ | unanimously</p>',
    item_type: "pr_item",
    question: false,
    correct_answer: 0,
    item_list: null,
    item_id: null,
    condition: null,
  },
  {
    s0: '<p class="trial-stimulus">________ | _______ | ___________ | ___________ | ___________</p>',
    s1: '<p class="trial-stimulus">The boss | _______ | ___________ | ___________ | ___________</p>',
    s2: '<p class="trial-stimulus">________ | offered | ___________ | ___________ | ___________</p>',
    s3: '<p class="trial-stimulus">________ | _______ | the manager | ___________ | ___________</p>',
    s4: '<p class="trial-stimulus">________ | _______ | ___________ | a promotion | ___________</p>',
    s5: '<p class="trial-stimulus">________ | _______ | ___________ | ___________ | in December</p>',
    item_type: "pr_item",
    question: false,
    correct_answer: 0,
    item_list: null,
    item_id: null,
    condition: null,
  },
  {
    s0: '<p class="trial-stimulus">__ | _______ | _________ |_______ | ____________</p>',
    s1: '<p class="trial-stimulus">We | _______ | _________ |_______ | ____________</p>',
    s2: '<p class="trial-stimulus">__ | painted | _________ |_______ | ____________</p>',
    s3: '<p class="trial-stimulus">__ | _______ | the walls |_______ | ____________</p>',
    s4: '<p class="trial-stimulus">__ | _______ | _________ | yellow | ____________</p>',
    s5: '<p class="trial-stimulus">__ | _______ | _________ | ______ | this morning</p>',
    item_type: "pr_item",
    question: `<div class='container trial-question'>
      <h2 class='trial-question-header'>The event involves walls painted brown</h2>
      <div>
        <div class='container'>
          <h2 class='trial-question-answer'>True</h2>
          <h2 class='trial-question-key'>F</h2>
        </div>
        <div class='container'>
          <h2 class='trial-question-answer'>False</h2>
          <h2 class='trial-question-key'>J</h2>
        </div>
      </div>
    </div>`,
    correct_answer: "j", // False
    item_list: null,
    item_id: null,
    condition: null,
  },
  // {
  //   s0: '<p class="trial-stimulus">________ | ________ | __________ | ______ | ___________</p>',
  //   s1: '<p class="trial-stimulus">The chef | ________ | __________ | ______ | ___________</p>',
  //   s2: '<p class="trial-stimulus">________ | prepared | __________ | ______ | ___________</p>',
  //   s3: '<p class="trial-stimulus">________ | ________ | the guests | ______ | ___________</p>',
  //   s4: '<p class="trial-stimulus">________ | ________ | __________ | a meal | ___________</p>',
  //   s5: '<p class="trial-stimulus">________ | ________ | __________ | ______ | at midnight</p>',
  //   item_type: "pr_item",
  //   question: false,
  //   correct_answer: 0,
  //   item_list: null,
  //   item_id: null,
  //   condition: null,
  // },
  // {
  //   s0: '<p class="trial-stimulus">_________ | ______ | ________ | _____________ | _________</p>',
  //   s1: '<p class="trial-stimulus">The storm | ______ | ________ | _____________ | _________</p>',
  //   s2: '<p class="trial-stimulus">_________ | caused | ________ | _____________ | _________</p>',
  //   s3: '<p class="trial-stimulus">_________ | ______ | the city | _____________ | _________</p>',
  //   s4: '<p class="trial-stimulus">_________ | ______ | ________ | severe damage | _________</p>',
  //   s5: '<p class="trial-stimulus">_________ | ______ | ________ | _____________ | overnight</p>',
  //   item_type: "pr_item",
  //   question: false,
  //   correct_answer: 0,
  //   item_list: null,
  //   item_id: null,
  //   condition: null,
  // },
  // {
  //   s0: '<p class="trial-stimulus">_________ | ______ | __________ | ____________ | ___________</p>',
  //   s1: '<p class="trial-stimulus">The judge | ______ | __________ | ____________ | ___________</p>',
  //   s2: '<p class="trial-stimulus">_________ | handed | __________ | ____________ | ___________</p>',
  //   s3: '<p class="trial-stimulus">_________ | ______ | the lawyer | ____________ | ___________</p>',
  //   s4: '<p class="trial-stimulus">_________ | ______ | __________ | the document | ___________</p>',
  //   s5: '<p class="trial-stimulus">_________ | ______ | __________ | ____________ | immediately</p>',
  //   item_type: "pr_item",
  //   question: false,
  //   correct_answer: 0,
  //   item_list: null,
  //   item_id: null,
  //   condition: null,
  // },
  // {
  //   s0: '<p class="trial-stimulus">_____________ | ____ | __ | _____________ | _________</p>',
  //   s1: '<p class="trial-stimulus">Our neighbors | ____ | __ | _____________ | _________</p>',
  //   s2: '<p class="trial-stimulus">_____________ | sold | __ | _____________ | _________</p>',
  //   s3: '<p class="trial-stimulus">_____________ | ____ | us | _____________ | _________</p>',
  //   s4: '<p class="trial-stimulus">_____________ | ____ | __ | their old car | _________</p>',
  //   s5: '<p class="trial-stimulus">_____________ | ____ | __ | _____________ | on Sunday</p>',
  //   item_type: "pr_item",
  //   question: false,
  //   correct_answer: 0,
  //   item_list: null,
  //   item_id: null,
  //   condition: null,
  // },
]

// EXTRAS - Extra Match Items
  // {
  //   // Match - None - 1PP
  //   s0: '<p class="trial-stimulus">__________ | ____ | __________ | ______ | ____</p>',
  //   s1: '<p class="trial-stimulus">The zebras | ____ | __________ | ______ | ____</p>',
  //   s2: '<p class="trial-stimulus">__________ | that | __________ | ______ | ____</p>',
  //   s3: '<p class="trial-stimulus">__________ | ____ | the horses | ______ | ____</p>',
  //   s4: '<p class="trial-stimulus">__________ | ____ | __________ | chased | ____</p>',
  //   s5: '<p class="trial-stimulus">__________ | ____ | __________ | ______ | fell</p>',
  //   item_type: "exp_item",
  //   question: false,
  //   correct_answer: 1,
  //   item_list: null,
  //   item_id: 1,
  // condition: "a"
  // },
  // {
  //   // Match - None - 2SS
  //   s0: '<p class="trial-stimulus">_______ | ____ | __________ | ______ | ______</p>',
  //   s1: '<p class="trial-stimulus">The fox | ____ | __________ | ______ | ______</p>',
  //   s2: '<p class="trial-stimulus">_______ | that | __________ | ______ | ______</p>',
  //   s3: '<p class="trial-stimulus">_______ | ____ | the rabbit | ______ | ______</p>',
  //   s4: '<p class="trial-stimulus">_______ | ____ | __________ | hugged | ______</p>',
  //   s5: '<p class="trial-stimulus">_______ | ____ | __________ | ______ | smiled</p>',
  //   item_type: "exp_item",
  //   question: false,
  //   correct_answer: 1,
  //   item_list: null,
  //   item_id: 2,
  // condition: "a"
  // },

   // {
  //   // Match - Low - 1SS
  //   s0: '<p class="trial-stimulus">_________ | ____ | _________ | ______ | _____</p>',
  //   s1: '<p class="trial-stimulus">The zebra | ____ | _________ | ______ | _____</p>',
  //   s2: '<p class="trial-stimulus">_________ | that | _________ | ______ | _____</p>',
  //   s3: '<p class="trial-stimulus">_________ | ____ | the horse | ______ | _____</p>',
  //   s4: '<p class="trial-stimulus">_________ | ____ | _________ | chases | _____</p>',
  //   s5: '<p class="trial-stimulus">_________ | ____ | _________ | ______ | falls</p>',
  //   item_type: "exp_item",
  //   question: false,
  //   correct_answer: 1,
  //   item_list: null,
  //   item_id: 1,
  // condition: "b"
  // },

    // {
  //   // Match - Low - 2PP
  //   s0: '<p class="trial-stimulus">_________ | ____ | ___________ | ___ | _____</p>',
  //   s1: '<p class="trial-stimulus">The foxes | ____ | ___________ | ___ | _____</p>',
  //   s2: '<p class="trial-stimulus">_________ | that | ___________ | ___ | _____</p>',
  //   s3: '<p class="trial-stimulus">_________ | ____ | the rabbits | ___ | _____</p>',
  //   s4: '<p class="trial-stimulus">_________ | ____ | ___________ | hug | _____</p>',
  //   s5: '<p class="trial-stimulus">_________ | ____ | ___________ | ___ | smile</p>',
  //   item_type: "exp_item",
  //   question: false,
  //   correct_answer: 1,
  //   item_list: null,
  //   item_id: 2,
  // condition: "b"
  // },

    // {
  //   // Match - High - 1PP
  //   s0: '<p class="trial-stimulus">__________ | ____ | __________ | ___________ | ___________</p>',
  //   s1: '<p class="trial-stimulus">The zebras | ____ | __________ | ___________ | ___________</p>',
  //   s2: '<p class="trial-stimulus">__________ | that | __________ | ___________ | ___________</p>',
  //   s3: '<p class="trial-stimulus">__________ | ____ | the horses | ___________ | ___________</p>',
  //   s4: '<p class="trial-stimulus">__________ | ____ | __________ | are chasing | ___________</p>',
  //   s5: '<p class="trial-stimulus">__________ | ____ | __________ | ___________ | are falling</p>',
  //   item_type: "exp_item",
  //   question: false,
  //   correct_answer: 1,
  //   item_list: null,
  //   item_id: 1,
  // condition: "c"
  // },
  // {
  //   // Match - High - 2SS
  //   s0: '<p class="trial-stimulus">_______ | ____ | __________ | __________ | __________</p>',
  //   s1: '<p class="trial-stimulus">The fox | ____ | __________ | __________ | __________</p>',
  //   s2: '<p class="trial-stimulus">_______ | that | __________ | __________ | __________</p>',
  //   s3: '<p class="trial-stimulus">_______ | ____ | the rabbit | __________ | __________</p>',
  //   s4: '<p class="trial-stimulus">_______ | ____ | __________ | is hugging | __________</p>',
  //   s5: '<p class="trial-stimulus">_______ | ____ | __________ | __________ | is smiling</p>',
  //   item_type: "exp_item",
  //   question: false,
  //   correct_answer: 1,
  //   item_list: null,
  //   item_id: 2,
  // condition: "c"
  // },