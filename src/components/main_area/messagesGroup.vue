<template>
  <div class="flex flex-col gap-2">
    <day-badge :time="day"></day-badge>
    <section class="flex flex-col-reverse gap-2">
      <chat-message v-for="msg in messages"
        :key="msg.id"
        :sender-username="msg.sender.userName"
        :content="msg.content"
        :timestamp="msg.timeStamp"
      ></chat-message>
    </section>
  </div>
</template>

<script>
import dayBadge from './dayBadge.vue';
import chatMessage from './chatMessage.vue';

export default {
  props: ['day', 'messages'],
  components: {
    dayBadge,
    chatMessage
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>