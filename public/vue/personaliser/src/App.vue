<template>
    <div class="courses">

        <div class="search">
            <input type="text" placeholder="Search for courses..." v-model="searchQuery">
        </div>

        <div class="course-list">
            <div class="course" v-for="course in courses" :key="course.id">
                <h3>{{ course.title }}</h3>
                <p>{{ course.description }}</p>
                <a :href="'/courses/' + course.slug" class="btn">View Course</a>
            </div>
            <button @click="loadMore" class="btn">Load More</button>
        </div>
        

        
    </div>
</template>

<script setup>

import { onMounted, ref } from 'vue';

const courses = ref([]);

const searchQuery = ref('');

onMounted(async () => {

  
    const response = await fetch('/np-admin/np-ajax/?action=get_templates&post_type=' + postType);

    const json = await response.json();

    templates.value = json;

})



</script>
