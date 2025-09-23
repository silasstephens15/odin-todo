//local storage test from MDN
function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      storage &&
      storage.length !== 0
    );
  }
}

function updateStorage(reminders) {
  if (storageAvailable("localStorage")) {
    localStorage.setItem("reminders", JSON.stringify(reminders));
  }
}

export { storageAvailable, updateStorage };
