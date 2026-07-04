/**
 * @typedef IQuestionModel
 * @property {number} id ID pertanyaan
 * @property {string} type Jenis soal
 * @property {string|null} question Text pertanyaan
 * @property {string|null} additional Tcck
 * @property {string|null} additionalQuestion Text pertanyaan tambahan
 * @property {string|null} image Nama gambar
 * @property {string} subjectMatter Materi
 * @property {string[]|null} choices Pilihan jawaban yang tersedia
 * @property {() => IQuestionModel} replaceQuestion
 * @property {() => IQuestionModel} replaceAdditionalQuestion
 */

/**
 * Question model
 * @param {object} question
 * @returns {IQuestionModel}
 */
export default function QuestionModel(question) {
  this.id = question.id;
  this.question = question.tks;
  this.additionalQuestion = question.ttb;
  this.image = question.gbr;
  this.type = question.jns;
  this.subjectMatter = question.mtr;
  this.additional = question.tcck;

  this.choices = Array.from(Array(5).keys())
    .map((v, i) => question[`pl${i + 1}`])
    .filter((v) => v !== '')
    .filter((v) => v !== null);

  return this;
}

/**
 * Replace specific character in question
 * @param {string} searchValue
 * @param {string} replaceValue
 * @return {IQuestionModel}
 */
QuestionModel.prototype.replaceQuestion = function replaceQuestion(
  searchValue,
  replaceValue
) {
  this.question = this.question.replaceAll(searchValue, replaceValue);

  return this;
};

/**
 * Replace specific character in additional question
 * @param {string} searchValue
 * @param {string} replaceValue
 * @returns {IQuestionModel}
 */
QuestionModel.prototype.replaceAdditionalQuestion =
  function replaceAdditionalQuestion(searchValue, replaceValue) {
    this.additionalQuestion = this.additionalQuestion.replaceAll(
      searchValue,
      replaceValue
    );

    return this;
  };
