<template>
    <div class="icon">
        <component v-if="icon" :is="icon" size="1em"></component>
    </div>
</template>

<script lang="ts" setup>
import * as icons from "lucide-vue-next";
import { computed } from 'vue';
import { omit } from 'lodash-es';
import { IconProps } from "./type";

const props = withDefaults(defineProps<IconProps>(),{})
 
const iconName = computed(() => {
    return props.name.replace(/-(\w)/g, function(match, p1) {
        return p1.toUpperCase();
    }).replace(/^\w/, function(match) {
        return match.toUpperCase();
    });
})

const icon = computed(() => {
    const _icons = omit(icons,['createLucideIcon','icons']);
    return _icons[iconName.value as keyof typeof _icons];
})
</script>