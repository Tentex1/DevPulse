import { useState } from "react";
import { Card, Chips, Chip, TextField, Progress } from "material/react";
import type { TranslationSchema } from "../i18n";

interface ResourceMonitorPageProps {
  isDesktop: boolean;
  t: TranslationSchema["resourceMonitor"];
}

type IntervalRate = "1s" | "5s" | "Manual";

export default function ResourceMonitorPage({ isDesktop, t }: ResourceMonitorPageProps) {
  const [intervalRate, setIntervalRate] = useState<IntervalRate>("1s");
  const [processFilter, setProcessFilter] = useState<string>("");

  if (!isDesktop) {
    return (
      <Card variant="filled">
        <div className="card-body-pad" style={{ padding: "48px 24px", alignItems: "center", textAlign: "center" }}>
          <span className="m3-pill error">{t.desktopOnlyBadge}</span>
          <h2 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.desktopOnlyTitle}</h2>
          <p style={{ maxWidth: "520px", margin: 0, color: "var(--mtrl-sys-color-on-surface-variant)" }}>
            {t.desktopOnlyDesc}
          </p>
        </div>
      </Card>
    );
  }

  const rates: IntervalRate[] = ["1s", "5s", "Manual"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <section className="metrics-4col">
        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.cpuLoad}</span>
              <span className="m3-pill secondary">{t.desktopLive}</span>
            </div>
            <div className="stat-big">0.0%</div>
            <div className="row-between">
              <span className="micro-label">{t.cores}</span>
              <span className="micro-label">{t.rustReady}</span>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.memoryRam}</span>
              <span className="m3-pill secondary">{t.desktopLive}</span>
            </div>
            <div className="stat-big">0.00 <span className="micro-label">/ -- GB</span></div>
            <Progress value={0} ariaLabel={t.memoryRam} />
            <span className="micro-label">{t.usage}</span>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.diskIo}</span>
              <span className="m3-pill secondary">{t.desktopLive}</span>
            </div>
            <div className="stat-big">0.0 <span className="micro-label">MB/s</span></div>
            <div className="row-between">
              <span className="micro-label">{t.read}</span>
              <span className="micro-label">{t.write}</span>
            </div>
          </div>
        </Card>

        <Card variant="filled">
          <div className="card-body-pad">
            <div className="row-between">
              <span className="micro-label">{t.network}</span>
              <span className="m3-pill secondary">{t.desktopLive}</span>
            </div>
            <div className="stat-big">-- <span className="micro-label">ms RTT</span></div>
            <div className="row-between">
              <span className="micro-label">TX: 0 KB/s</span>
              <span className="micro-label">RX: 0 KB/s</span>
            </div>
          </div>
        </Card>
      </section>

      <Card variant="filled">
        <div className="card-body-pad">
          <div className="row-between">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.runningTelemetry}</h3>
              <span className="m3-pill secondary">{t.nativeBridge}</span>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
              <Chips
                value={intervalRate}
                selection="single"
                ariaLabel="Refresh rate"
                onChange={(event) => {
                  const val = event.detail.value as IntervalRate;
                  if (val) setIntervalRate(val);
                }}
              >
                {rates.map((rate) => (
                  <Chip key={rate} value={rate} variant="filter">{rate}</Chip>
                ))}
              </Chips>
              <TextField
                variant="outlined"
                label={t.searchProcess}
                value={processFilter}
                onInput={(event) => setProcessFilter(event.detail.value)}
              />
            </div>
          </div>

          <div className="empty-box">
            <h3 style={{ margin: 0, fontFamily: "var(--font-headline)" }}>{t.waitingTitle}</h3>
            <p style={{ maxWidth: "460px", margin: 0 }}>{t.waitingDesc}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}