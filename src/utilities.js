function findUpcomingReminders(projects) {
  const localTime = Date.now();
  let upcomingReminders = [];
  for (let i = 0; i < Object.keys(projects).length; i++) {
    let project = Object.keys(projects)[i];
    for (let j = 0; j < projects[project].length; j++) {
      if (Object.keys(projects[project][j]).includes("dueDate")) {
        const dueDate = Date.parse(projects[project][j].dueDate);
        if (dueDate - localTime < 86400000) {
          upcomingReminders.push(projects[project][j]);
          upcomingReminders[upcomingReminders.length - 1].key = project;
        }
      }
    }
  }
  return upcomingReminders;
}

export { findUpcomingReminders };
