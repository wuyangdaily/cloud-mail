import type { input } from "zod";
import type { settingDto } from "@entity/dto/setting";
import type { SettingVo } from "@entity/vo/setting";

export type Language = "zh" | "en";
export type NoticeSettings = Pick<SettingVo, Extract<keyof SettingVo, `notice${string}`>>;

// 筛选项在服务端校验时才会从数组转换为字符串。
export type SettingUpdate = input<typeof settingDto>;

export interface SettingState {
  domainList: SettingVo["domainList"];
  // 公开配置的匿名收件域名是数组，后台配置是逗号分隔字符串。
  settings: Partial<Omit<SettingVo, "anonymousReceiveDomains">> & {
    anonymousReceiveDomains?: string | string[];
  };
  lang: Language | "";
}
