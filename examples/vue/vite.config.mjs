import vue from "@vitejs/plugin-vue";

// `kazu-board` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "kazu-board" } } })],
};
