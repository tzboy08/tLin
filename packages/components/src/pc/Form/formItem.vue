<template>
    <a-form-item v-bind="$props">
        <slot></slot>
    </a-form-item>
</template>

<script lang="ts" setup>
import { FormItemType } from './type';

withDefaults(defineProps<FormItemType>(), {});
</script>
