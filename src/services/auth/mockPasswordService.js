// PLACEHOLDER until the backend exists. The real current password must be checked
// by the server, and this file must be deleted when that endpoint is connected.
let mockPassword = 'Password123';

export const changeMockPassword = (currentPassword, newPassword) => {
  if (currentPassword !== mockPassword) {
    return { success: false, error: 'Current password is incorrect' };
  }
  mockPassword = newPassword;
  return { success: true, error: '' };
};
