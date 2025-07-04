// 从持久化的 store 中恢复页面状态
import { usePlayerStore, useProgressStore } from "../stores";
// json 对象数据不能直接读取
export const localPageState = {
  progress: JSON.parse(localStorage.getItem("progress")),
  player: JSON.parse(localStorage.getItem("player")),
};
console.log(localPageState.player);

export function restorePageFromProgress(localPageState) {
  const progressStore = useProgressStore();

  console.log("progressStore: ", progressStore);

  // 若 本地存档非空 && ref为空？ 时：
  if (localPageState.progress) {
    progressStore.currentRouteName = localPageState.progress.currentRouteName;
    progressStore.roundIndex = localPageState.progress.roundIndex;
    progressStore.endingIndex = localPageState.progress.endingIndex;
  }
  console.log("progressStore: ", progressStore);
}

export function restorePageFromPlayer(localPageState) {
  const playerStore = usePlayerStore();

  console.log("localPageState", localPageState);

  console.log("playerStore", playerStore);

  if (localPageState.player) {
    playerStore.status = localPageState.player.status;
  }
  console.log("playerStore: ", playerStore);
}
