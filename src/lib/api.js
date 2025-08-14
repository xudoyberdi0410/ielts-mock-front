// Thin wrappers around generated OpenAPI client to keep same API surface
import { OpenAPI, HealthService, QuestionsService, SessionsService } from "./client";

export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
OpenAPI.BASE = BASE_URL;

export async function health() {
  return HealthService.healthHealthGet();
}

export function listQuestions({ limit = 100, offset = 0 } = {}) {
  return QuestionsService.listQuestionsQuestionsGet(limit, offset);
}

export function createQuestion(payload) {
  return QuestionsService.createQuestionQuestionsPost(payload);
}

export function deleteQuestion(question_id) {
  return QuestionsService.deleteQuestionQuestionsQuestionIdDelete(Number(question_id));
}

export function getQuestion(question_id) {
  return QuestionsService.getQuestionQuestionsQuestionIdGet(Number(question_id));
}

export function addOption(question_id, payload) {
  return QuestionsService.addOptionQuestionsQuestionIdOptionsPost(Number(question_id), payload);
}

export function updateQuestion(question_id, payload) {
  return QuestionsService.updateQuestionQuestionsQuestionIdPatch(Number(question_id), payload);
}

export function updateOption(option_id, payload) {
  return QuestionsService.updateOptionQuestionsOptionsOptionIdPatch(Number(option_id), payload);
}

export function deleteOption(option_id) {
  return QuestionsService.deleteOptionQuestionsOptionsOptionIdDelete(Number(option_id));
}

export function startSession(full_name) {
  return SessionsService.startSessionSessionsPost({ full_name });
}

export function getSession(session_id) {
  return SessionsService.getSessionSessionsSessionIdGet(Number(session_id));
}

export function submitAnswer(session_id, payload) {
  return SessionsService.submitAnswerSessionsSessionIdAnswersPost(Number(session_id), payload);
}

export function updateAnswer(session_id, payload) {
  return SessionsService.updateAnswerSessionsSessionIdAnswersPatch(Number(session_id), payload);
}

export function finishSession(session_id) {
  return SessionsService.finishSessionSessionsSessionIdFinishPost(Number(session_id));
}

export function getProgress(session_id, total_questions) {
  return SessionsService.getProgressSessionsSessionIdProgressGet(Number(session_id), Number(total_questions));
}

export function getResults(session_id) {
  return SessionsService.getResultsSessionsSessionIdResultsGet(Number(session_id));
}

// New: list finished sessions via generated client
export function listFinishedSessions() {
  return SessionsService.listFinishedSessionsSessionsGet();
}

const api = {
  BASE_URL,
  health,
  listQuestions,
  createQuestion,
  deleteQuestion,
  getQuestion,
  addOption,
  updateQuestion,
  updateOption,
  deleteOption,
  startSession,
  getSession,
  submitAnswer,
  updateAnswer,
  finishSession,
  getProgress,
  getResults,
  listFinishedSessions,
};

export default api;
