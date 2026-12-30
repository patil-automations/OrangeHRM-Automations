function uniqueSuffix() {
  const timestamp = Date.now().toString(36).slice(-6);
  const random = Math.random().toString(36).slice(2, 5);
  return `${timestamp}${random}`;
}

export function createEmployeeData() {
  const suffix = uniqueSuffix();

  return {
    firstName: `QA${suffix}`,
    middleName: 'Lifecycle',
    lastName: `Employee${suffix}`,
    updatedLastName: `Updated${suffix}`,
  };
}
