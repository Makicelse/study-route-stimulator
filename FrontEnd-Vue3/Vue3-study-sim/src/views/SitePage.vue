<template>
  <div class="w-screen h-screen">
    <!-- 顶部导航 -->
    <div class="header w-full shadow-md bg-base-100 sticky top-0 z-10">
      <NavBar />
    </div>

    <!-- 整体容器 -->
    <div class="container mx-auto px-4 py-6 space-y-6 bg-base-300 h-full">
      <!-- 路线选择页 -->
      <div
        v-if="!routeSelected && !isFinalEnding"
        class="flex-col items-center"
      >
        <h2 class="text-xl font-semibold mb-4 flex justify-center">
          请选择路线：
        </h2>
        <div class="grid md:grid-cols-3 gap-4 mb-6">
          <RouteCard :routeNames="routeNames" @select="selectRoute" />
        </div>
        <div class="flex justify-center">
          <button @click="determineRoute" class="btn btn-primary">确定</button>
        </div>
      </div>

      <!-- 游戏核心流程 -->
      <div
        v-else-if="!isFinalEnding"
        class="main-wrapper flex flex-col md:flex-row gap-6"
      >
        <!-- 侧边栏 -->
        <div class="aside w-full md:w-1/4">
          <PlayerStatus
            :status="playerStatus"
            :originStatus="roundInitialStatus"
          />
        </div>

        <!-- 核心区 -->
        <div class="main w-full md:w-3/4 ml-10 space-y-6 flex items-center">
          <div class="eventArea bg-base-200 p-4 rounded-xl shadow-md space-y-4">
            <EventCard :event="currentEvent" @choose="handleChoice" />
            <ActionButtons @next="loadNextRound" @reset="restart" />
          </div>

          <div class="progBar h-4 bg-neutral rounded-full overflow-hidden">
            <div
              class="h-full bg-primary w-1/2 transition-all duration-300 ease-in-out"
            ></div>
            <!-- ↑ 假设这里进度条为 50%，你可以动态绑定宽度 -->
          </div>
        </div>
      </div>

      <!-- 最终结算 -->
      <div v-else class="space-y-6">
        <EndingResult :finalEnding="finalEnding" :playerStatus="playerStatus" />
        <div class="m-4 flex justify-center">
          <RestartButton @reset="restart"/>
          <button @click="goHome()" class="btn">返回首页</button>
        </div>
      </div>
    </div>

    <!-- AI 助手 -->
    <div class="fixed bottom-4 right-4 z-20">
      <ChatbotContainer />
    </div>
  </div>
</template>

<script>
import { onMounted, ref } from "vue";
// 引入数据、函数
import { events as routeEvents } from "../data/events";
import { getAiSuggestion } from "../api/aiHelper";
import {
  localPageState,
  restorePageFromPlayer,
  restorePageFromProgress,
} from "../utils/restore";
import { matchCondition } from "../utils/conditionCheck";
// 引入 mock api
// import { fetchRoutes } from "../api/mock/routes";
// 引入 pinia store
import { usePlayerStore, useProgressStore } from "../stores";
// 引入 router
import router from "../router";
// 引入组件
import NavBar from "../components/NavBar.vue";
import PlayerStatus from "../components/PlayerStatus.vue";
import EventCard from "../components/EventCard.vue";
import ActionButtons from "../components/ActionButtons.vue";
import RestartButton from "../components/RestartButton.vue";
import RouteCard from "../components/RouteCard.vue";
import EndingResult from "../components/EndingResult.vue";
import ChatbotContainer from "../components/ChatBot/ChatbotContainer.vue";

export default {
  components: {
    ActionButtons,
    ChatbotContainer,
    EventCard,
    EndingResult,
    NavBar,
    PlayerStatus,
    RestartButton,
    RouteCard,
  },
  methods: {
    goHome() {
      router.replace("/");
      this.restart();
    },
  },
  setup() {
    // 所有路线 routes
    const routes = ref(routeEvents);
    // const routes = ref([]);
    const routeNames = ref(routes.value.map((route) => route.route_name));
    // console.log("routeNames: ", routeNames.value);

    const routeSelected = ref(false);
    // 玩家属性状态 & 副本
    const playerStatus = ref({});
    // let roundInitialStatus = playerStatus.value;
    const roundInitialStatus = ref({});
    // 当前路线 route
    const curRouteIndex = ref(0); // 先创建，等玩家选择路线后再赋值
    // 当前回合 round
    const curRoundIndex = ref(0);
    const currentRound = ref({});
    // 当前事件 event
    const currentEvent = ref(currentRound.event);
    // 当前选择 option
    // const curOptionIndex = ref(0);
    // 游戏结局 ending-condition
    // const endings = ref(routes.value[curRouteIndex.value].ending_conditions);
    const endings = ref({});
    const isFinalEnding = ref(false);
    const finalEnding = ref({});

    // 存储进度 store
    const playerStore = usePlayerStore();
    const progressStore = useProgressStore();

    // 在 onMounted 中注册异步回调函数
    // onMounted(async () => {
    //   // 将 mock api 异步返回的 data 赋给 ref 对象的 value
    //   routes.value = await fetchRoutes();
    //   console.log("routes 已更新：", routes.value);
    //   // 设置 ending 值
    //   endings.value = routes.value[curRouteIndex.value].ending_conditions;
    // });
    onMounted(() => {
      // 将 localStorage 中的属性还原
      restorePageFromPlayer(localPageState);
      restorePageFromProgress(localPageState);
      // 这里可以做一些“界面初始化”的逻辑（可选）
      routeSelected.value = Boolean(progressStore.currentRouteName);
      isFinalEnding.value = progressStore.finished;
      // console.log(routeSelected.value, isFinalEnding.value);

      // console.log(curRouteIndex.value);

      // 这里“从store中还原数据到页面ref对象”，以后可以封装一下
      // （当存档中存在已选路线时）还原第几路线

      // console.log(
      //   "progressStore.currentRouteName: ",
      //   progressStore.currentRouteName
      // );

      if (progressStore.currentRouteName) {
        curRouteIndex.value = routes.value.findIndex((element) => {
          // console.log("element.route_name: ", element.route_name);
          return element.route_name === progressStore.currentRouteName;
        });
        console.log("curRouteIndex.value: ", curRouteIndex.value);
        endings.value = routes.value[curRouteIndex.value].ending_conditions;
      }

      // 还原回合数
      if (progressStore.roundIndex) {
        curRoundIndex.value = progressStore.roundIndex;
      }

      if (isFinalEnding.value) {
        const entries = Object.entries(endings.value);
        const [title, data] = entries[progressStore.endingIndex] || [];

        if (title && data) {
          finalEnding.value = {
            title,
            description: data.description,
          };
        } else {
          console.warn("结局索引无效，未找到对应结局");
        }
      }
      loadRound(curRoundIndex.value);

      roundInitialStatus.value = { ...playerStore.status };
      // console.log("roundInitialStatus: ", roundInitialStatus);
      // 给 finalEnding 赋值

      // 为了在页面一开始就加载属性数字
      playerStatus.value = { ...roundInitialStatus.value };
    });

    // 路线选择
    const selectRoute = (index) => {
      console.log("route_index: ", index);

      curRouteIndex.value = index;

      const route = routes.value[index];
      playerStatus.value = { ...route.initial_attributes };

      endings.value = routes.value[curRouteIndex.value].ending_conditions;
    };

    // 加载指定回合
    const loadRound = async (roundIndex) => {
      const round = routes.value[curRouteIndex.value].rounds[roundIndex];
      curRoundIndex.value = roundIndex;
      currentRound.value = round;
      currentEvent.value = {
        event: round.event,
        description: round.description,
        options: round.options,
      };
      // 设置初始属性值
      roundInitialStatus.value = playerStatus.value;
      console.log("roundInitialStatus.value:", roundInitialStatus.value);

      // （异步）获得 AI 助手建议
      const info = {
        background: round.description,
        characterStatus: playerStatus.value,
        options: round.options,
      };
      const aiResponse = await getAiSuggestion(info);
      console.log(aiResponse);
    };

    // 确定路线
    const determineRoute = () => {
      console.log("路线确认！");
      routeSelected.value = true;
      console.log(routeSelected.value, isFinalEnding.value);

      let currentRoute = routes.value[curRouteIndex.value];
      // store 存储路线名
      progressStore.currentRouteName = currentRoute.route_name;
      // console.log("决定路线-progress：", progressStore.currentRouteName);
      // store 存储玩家属性
      playerStore.initStatus(currentRoute.initial_attributes);
      // console.log("决定路线-player：", playerStore.status);

      loadRound(0);
      // console.log(playerStatus.value);
    };

    // 处理选项
    const handleChoice = (choice) => {
      // console.log("choice: ", choice);

      // console.log("playerStatus:", playerStatus.value);

      // 参数 choice 是个对象
      playerStatus.value = { ...roundInitialStatus.value }; // 先重置再叠加
      Object.keys(choice.effect).forEach((key) => {
        console.log("playerStatus.value[key]: ", playerStatus.value[key]);

        console.log("choice.effect[key]: ", choice.effect[key]);

        playerStatus.value[key] += choice.effect[key];
      });
      console.log("playerStatus:", playerStatus.value);
    };

    // 进入下一轮
    const loadNextRound = () => {
      // 如果上一轮是最后一轮，则结束游戏

      // store 存储玩家属性
      playerStore.initStatus(playerStatus.value);
      // console.log("加载下一回合-player：", playerStore.status);

      if (
        curRoundIndex.value + 1 <
        routes.value[curRouteIndex.value].rounds.length
      ) {
        let temp = curRoundIndex.value + 1;
        // store 向后推进一局
        progressStore.roundIndex = temp;

        // console.log("加载下一回合-progress_index：", progressStore.roundIndex);

        loadRound(temp);
      } else {
        console.log("已到达最后回合");
        // store 标记已结束
        progressStore.finished = true;

        // 加载结局视图
        loadEnding();
      }
    };

    // 进入结局
    const loadEnding = () => {
      isFinalEnding.value = true;

      // 判断结局
      console.log("开始判断结局");
      console.log("endings内容：", endings.value);

      let index = 0;
      for (const [key, val] of Object.entries(endings.value)) {
        console.log("检查条件：", key, val.require);
        const result = checkCondition(val.require, playerStatus.value);
        console.log("检查结果：", result);

        if (result) {
          finalEnding.value = {
            title: key,
            description: val.description,
          };
          // 存储结局
          progressStore.endingIndex = index;

          break;
        } else {
          index++;
        }
      }
      console.log("final-ending:", finalEnding.value);

      console.log("传递finalEnding！");
    };

    // checkCondition
    // require(string): 结局达成条件  // attributes(number): 玩家当前属性
    function checkCondition(require, attributes) {
      return Object.entries(require).every(([key, val]) => {
        // 使用新函数，检查条件更详细
        return matchCondition(attributes[key], val);
      });
    }

    // 重置游戏
    function restart() {
      // 重置进度相关变量
      playerStatus.value = {};
      roundInitialStatus.value = {};

      curRouteIndex.value = 0;

      curRoundIndex.value = 0;
      currentRound.value = {};

      currentEvent.value = currentRound.event;

      // 重置 store 存储数据
      // 调用各自的 $reset
      playerStore.$reset();
      progressStore.$reset();
      console.log("重置游戏-player", playerStore.status);
      console.log("重置游戏-progress", progressStore);

      // 控制页面变量，回到初始（路线选择）页面
      routeSelected.value = false;
      isFinalEnding.value = false;

      console.log("已重开模拟！");
    }

    return {
      routes,
      routeNames,
      routeSelected,
      playerStatus,
      roundInitialStatus,
      currentEvent,
      finalEnding,
      isFinalEnding,

      selectRoute,
      loadRound,
      determineRoute,
      handleChoice,
      loadNextRound,
      loadEnding,
      restart,
    };
  },
};
</script>

<style scoped>
.navBar {
  display: flex;
  justify-content: space-between;
}

.container {
  display: flex;
  justify-content: center;
}

.main-wrapper {
  display: flex;
}

.main-wrapper .aside {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
