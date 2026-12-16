import type { NavigatorScreenParams } from "@react-navigation/native";
import type { Station } from "../types";

export type LegalDocType =
  | "privacy"
  | "terms"
  | "disclaimer"
  | "acknowledgements"
  | "licenses";

export type MainTabParamList = {
  Home: undefined;
  Map: { city?: string } | undefined;
  Stations: { city?: string; query?: string; connector?: string } | undefined;
  Connectors: undefined;
  About: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  StationDetail: {
    stationId: string;
    station?: Station;
  };
  AboutSupport: {
    focusReport?: boolean;
  } | undefined;
  LegalInfo: {
    doc: LegalDocType;
  };
};
