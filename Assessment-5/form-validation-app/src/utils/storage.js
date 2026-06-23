export const saveDraft = (data) => {
  localStorage.setItem("formDraft", JSON.stringify(data));
};

export const getDraft = () => {
  const draft = localStorage.getItem("formDraft");
  return draft ? JSON.parse(draft) : null;
};

export const clearDraft = () => {
  localStorage.removeItem("formDraft");
};

export const saveSubmittedUser = (data) => {
  sessionStorage.setItem("submittedUser", JSON.stringify(data));
};