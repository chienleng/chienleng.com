// No client-side router here, so every recipe is a full page load. HomeView may
// not notice recipe data that arrives through client-side navigation.
export const csr = false;
