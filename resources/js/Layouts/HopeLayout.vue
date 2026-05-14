<script setup>
import { onMounted, nextTick } from 'vue';
import { loadHopeUiScripts } from '@/hope-ui-loader';

import HopeSidebar from '@/Components/HopeSidebar.vue';
import HopeNavbar from '@/Components/HopeNavbar.vue';
import HopeFooter from '@/Components/HopeFooter.vue';

onMounted(async () => {
    await nextTick();
    await loadHopeUiScripts();

    const loader = document.getElementById('loading');
    if (loader) {
        loader.style.display = 'none';
    }
});
</script>

<template>
    <!-- Loader -->
    <div id="loading">
        <div class="loader simple-loader">
            <div class="loader-body"></div>
        </div>
    </div>

    <HopeSidebar />

    <main class="main-content">
        <div class="position-relative iq-banner">
            <HopeNavbar />

        </div>

        <slot />

        <HopeFooter />
    </main>
</template>