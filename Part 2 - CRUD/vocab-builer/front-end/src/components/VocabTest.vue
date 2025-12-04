<template>
  <div>
    <h3 v-if="!testOver">
      Question {{ words.length - randWords.length + 1 }} / {{ words.length }}
    </h3>
    <h2>Score: {{ score }} out of {{ words.length }}</h2>

    <form action="#" @submit.prevent="onSubmit" >
      <div class="ui labeled input fluid">
        <div class="ui label">
          <i class="germany flag"></i> German
        </div>
        <input type="text" readonly :value="currWord.german" />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          <i class="united kingdom flag"></i> English
        </div>
        <input
          type="text"
          placeholder="Enter English word..."
          v-model="english"
          autocomplete="off"
        />
      </div>

      <div class="ui labeled input fluid">
        <div class="ui label">
          <i class="vietnam flag"></i> Vietnamese
        </div>
        <input
          type="text"
          placeholder="Enter Vietnamese word..."
          v-model="vietnamese"
          autocomplete="off"
        />
      </div>

      <button class="positive ui button">Submit</button>
    </form>

    <p :class="['results', resultClass]" v-if="testOver" v-html="result"></p>
    <button class="ui button" @click="restartTest" v-if="testOver">Restart Test</button>
  </div>
</template>

<script>
export default {
  name: "vocab-test",
  props: {
    words: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      randWords: [...this.words.sort(() => 0.5 - Math.random())],
      incorrectGuesses: [],
      result: "",
      resultClass: "",
      english: "",
      vietnamese: "",
      score: 0,
      testOver: false,
    };
  },
  computed: {
    currWord() {
      return this.randWords.length ? this.randWords[0] : {};
    },
  },
  methods: {
    onSubmit() {
      let partialScore = 0;
      const wrongEntry = {
        german: this.currWord.german,
        english: this.currWord.english,
        vietnamese: this.currWord.vietnamese,
      };

      if (this.english === this.currWord.english) {
        partialScore += 0.5;
      } else {
        this.incorrectGuesses.push(wrongEntry);
      }

      if (this.vietnamese === this.currWord.vietnamese) {
        partialScore += 0.5;
      } else {
        // Đảm bảo không push 2 lần nếu đã sai EN
        if (
          !this.incorrectGuesses.find(
            (w) => w.german === this.currWord.german
          )
        ) {
          this.incorrectGuesses.push(wrongEntry);
        }
      }

      if (partialScore === 1) {
        this.flash("Perfect!", "success", { timeout: 10000 });
      } else if (partialScore > 0) {
        this.flash("Partially correct!", "warning", { timeout: 10000 });
      } else {
        this.flash("Wrong!", "error", { timeout: 10000 });
      }

      this.score += partialScore;
      this.english = "";
      this.vietnamese = "";
      this.randWords.shift();

      if (this.randWords.length === 0) {
        this.testOver = true;
        this.displayResults();
      }
    },

    restartTest() {
      this.randWords = [...this.words.sort(() => 0.5 - Math.random())];
      this.english = '';
      this.vietnamese = '';
      this.score = 0;
      this.testOver = false;
      this.incorrectGuesses = [];
      this.result = '';
      this.resultClass = '';
    },

    displayResults() {
      if (this.incorrectGuesses.length === 0) {
        this.result = "🎉 You got everything correct. Well done!";
        this.resultClass = "success";
      } else {
        let html =
          "<strong>You got the following words wrong:</strong><ul>";
        this.incorrectGuesses.forEach((word) => {
          html += `<li><b>${word.german}</b> → Correct: ${word.english} / ${word.vietnamese}</li>`;
        });
        html += "</ul>";
        this.result = html;
        this.resultClass = "error";
      }
    },
  },
};
</script>

<style scoped>
.results {
  margin: 25px auto;
  padding: 15px;
  border-radius: 5px;
}

.error {
  border: 1px solid #ebccd1;
  color: #a94442;
  background-color: #f2dede;
}

.success {
  border: 1px solid #d6e9c6;
  color: #3c763d;
  background-color: #dff0d8;
}
</style>
