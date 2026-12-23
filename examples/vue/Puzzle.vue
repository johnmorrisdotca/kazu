<script setup lang="ts">
import "@johnmorrisdotca/kazu/element/define";

const board = {
  kind: "number-place",
  grid: "9",
  level: "medium",
  seed: "2026",
  width: "480",
  lang: "en",
};
</script>

<template>
  <kazu-board v-bind="board"></kazu-board>
</template>
