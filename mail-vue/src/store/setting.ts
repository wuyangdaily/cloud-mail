import { defineStore } from "pinia";
import type { SettingState } from "@/types/setting";
export const useSettingStore = defineStore("setting", {
  state: (): SettingState => ({
    domainList: [],
    settings: {
      r2Domain: "",
      loginOpacity: 1,
      background: "",
      anonymousReceive: 0,
      anonymousReceiveCount: 10,
      anonymousReceiveDays: 0,
      anonymousReceiveRefresh: 10,
      anonymousReceiveBlacklist: "",
      anonymousReceiveRegisteredUser: 0,
      anonymousReceiveDomains: [],
    },
    lang: "",
  }),
  persist: { pick: ["lang"] },
});
