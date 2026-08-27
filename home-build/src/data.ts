import project from "@data/project.json";
import actions from "@data/actions.json";
import decisions from "@data/decisions.json";
import logs from "@data/logs.json";
import budget from "@data/budget.json";
import schedule from "@data/schedule.json";
import trades from "@data/trades.json";
import permits from "@data/permits.json";
import playbook from "@data/playbook.json";
import jurisdiction from "@data/jurisdiction.json";
import site from "@data/site.json";
import type {
  ActionItem,
  Budget,
  DailyLog,
  Decision,
  Jurisdiction,
  PermitsFile,
  PlaybookChapter,
  Project,
  Schedule,
  SiteFile,
  Trade,
} from "./types";

export const data = {
  project: project as Project,
  actions: actions as ActionItem[],
  decisions: decisions as Decision[],
  logs: logs as DailyLog[],
  budget: budget as Budget,
  schedule: schedule as Schedule,
  trades: trades as Trade[],
  permits: permits as PermitsFile,
  playbook: playbook as PlaybookChapter[],
  jurisdiction: jurisdiction as Jurisdiction,
  site: site as SiteFile,
};
