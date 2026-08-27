import { Link } from "react-router-dom";
import { data } from "../data";
import { budgetTotals, daysOnJob, money, ownerLabel, statusLabel } from "../lib";

export function CommandPage() {
  const { project, actions, risks, site } = {
    project: data.project,
    actions: data.actions,
    risks: data.project.risks,
    site: data.site,
  };
  const totals = budgetTotals(data.budget);
  const phase = data.schedule.phases.find((p) => p.id === project.currentPhaseId);
  const nowActions = actions.filter((a) => a.status === "open" && a.priority === "now");
  return (
    <>
      <p className="page-kicker">Command</p>
      <h2 className="page-title">You are the general contractor.</h2>
      <p className="lede">
        {project.tagline} Day {daysOnJob(project.startedOn)}. Current phase:{" "}
        {phase?.name ?? project.currentPhaseId}. The lot is{" "}
        <Link to="/site">{site.parcel.taxAddress}</Link> — {site.parcel.acresNet} net acres, vacant and wooded.{" "}
        {site.oneLiner}
      </p>
      <div className="grid grid-3">
        <div className="card">
          <div className="pill now">The lot</div>
          <p className="stat">
            {site.parcel.acresNet.toFixed(1)} ac
          </p>
          <p className="muted">
            Block {site.parcel.block} Lot {site.parcel.lot}. SNS sheets 1 and 2 on file.{" "}
            <Link to="/site">Open the survey digest</Link>.
          </p>
        </div>
        <div className="card">
          <div className="pill">Working budget</div>
          <p className="stat">{money(totals.estimate)}</p>
          <p className="muted">{project.budgetNote}</p>
        </div>
        <div className="card">
          <div className="pill now">Do now</div>
          <p className="stat">{nowActions.length}</p>
          <p className="muted">Buildable envelope, zoning district, FIRM, sewer/water in writing. Sheet 2 is in.</p>
        </div>
      </div>
      <div className="grid grid-2">
        <div className="card">
          <h3>Do next</h3>
          <ul className="list">
            {actions
              .filter((a) => a.status !== "complete")
              .map((a) => (
              <li key={a.id}>
                <span className={`pill ${a.priority}`}>{a.priority}</span>{" "}
                <strong>{a.title}</strong>
                <div className="muted">
                  {ownerLabel(project, a.owner)} · {a.detail}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Risks to keep in front</h3>
          <ul className="list">
            {risks.map((r) => (
              <li key={r.id}>
                <span className={`pill ${r.level}`}>{r.level}</span>{" "}
                <strong>{r.title}</strong>
                <div className="muted">{r.detail}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Tell Cursor like a superintendent</h3>
        <ul className="list">
          {project.cursorHowTo.map((line) => (
            <li key={line} className="muted">
              “{line}”
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function SitePage() {
  const { site, project } = data;
  const p = site.parcel;
  return (
    <>
      <p className="page-kicker">The lot</p>
      <h2 className="page-title">{p.taxAddress}</h2>
      <p className="lede">{site.oneLiner}</p>
      <p className="muted" style={{ marginTop: 8 }}>
        {site.disclaimer}
      </p>
      <div className="grid grid-3">
        <div className="card">
          <div className="pill">Net acres</div>
          <p className="stat">{p.acresNet.toFixed(3)}</p>
          <p className="muted">
            {p.acresGross.toFixed(3)} gross · {p.acresSource}
          </p>
        </div>
        <div className="card">
          <div className="pill">Block / lot</div>
          <p className="stat">
            {p.block} / {p.lot}
          </p>
          <p className="muted">
            {p.municipality}. Deed {p.deedBook}/{p.deedPage}. Owner of record: {p.ownerOfRecord}.
          </p>
        </div>
        <div className="card">
          <div className="pill moss">Survey</div>
          <p className="stat">Both sheets</p>
          <p className="muted">
            {site.survey.firm} job {site.survey.job}. Field {site.survey.fieldDate}. Title block {site.survey.planDate}.{" "}
            {site.survey.pls} ({site.survey.license}).
          </p>
        </div>
      </div>
      {site.survey.sheets.map((sh) => (
        <div className="card survey-frame" style={{ marginTop: 16 }} key={sh.n}>
          <h3>{sh.label}</h3>
          <p className="muted">
            Scale {site.survey.scale}. {site.survey.datum}. {sh.shows}
          </p>
          <a href={sh.preview} target="_blank" rel="noreferrer">
            <img
              className="survey-preview"
              src={sh.preview}
              alt={`Survey of ${p.taxAddress}, Block ${p.block} Lot ${p.lot}, ${sh.label}`}
            />
          </a>
        </div>
      ))}
      <p className="muted" style={{ marginTop: 8 }}>
        Title block address is {p.surveyTitleAddress} — {p.addressNote}
      </p>
      <div className="grid grid-2">
        <div className="card">
          <h3>What the two sheets show</h3>
          <ul className="list">
            {site.whatTheSheetShows.map((line) => (
              <li key={line} className="muted">
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Constraints that site the house</h3>
          <ul className="list">
            {site.constraints.map((c) => (
              <li key={c.id}>
                <span className={`pill ${c.level}`}>{c.level}</span>{" "}
                <strong>{c.title}</strong>
                <div className="muted">{c.detail}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid grid-2">
        <div className="card">
          <h3>Do not do yet</h3>
          <ul className="list">
            {site.doNotDoYet.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3>Still missing</h3>
          <ul className="list">
            {site.stillMissing.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Neighbors</h3>
        <ul className="list">
          {site.neighbors.map((n) => (
            <li key={n.parcel}>
              <strong>{n.address}</strong> · {n.parcel}
              <div className="muted">{n.note}</div>
            </li>
          ))}
        </ul>
        <p className="muted" style={{ marginTop: 12 }}>
          Zoning still {project.land.zoning} Utilities: sewer — {project.land.utilities.sewer}
        </p>
      </div>
    </>
  );
}

export function HammontonPage() {
  const j = data.jurisdiction;
  return (
    <>
      <p className="page-kicker">Town of Hammonton</p>
      <h2 className="page-title">The code you sent</h2>
      <p className="lede">{j.codeEditionNoted}</p>
      <div className="card" style={{ marginTop: 20 }}>
        <h3>What this book is</h3>
        {j.whatThisCodeIs.map((p) => (
          <p key={p} className="muted">
            {p}
          </p>
        ))}
      </div>
      {j.municipalCode && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Chapters that actually move a house</h3>
          <p className="muted">{j.municipalCode.note}</p>
          <ul className="list">
            {j.municipalCode.chaptersThatMatter.map((c) => (
              <li key={c.id}>
                <strong>
                  Ch. {c.id} — {c.title}
                </strong>
                <div className="muted">{c.takeaway}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid grid-2">
        <div className="card">
          <h3>Permit order</h3>
          <ol>
            {j.sequence.map((s) => (
              <li key={s} className="muted" style={{ marginBottom: 8 }}>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h3>
            {j.office.name}
          </h3>
          <p className="muted">
            {j.office.address}
            <br />
            {j.office.hours}
            <br />
            {j.office.mainPhone}
          </p>
          <ul className="list">
            {j.office.people.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong>
                <div className="muted">
                  {p.role}
                  <br />
                  {p.phone}
                  {p.email ? ` · ${p.email}` : ""}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Still needed from the lot</h3>
        <ul className="list">
          {j.openQuestionsForTheLot.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function SchedulePage() {
  return (
    <>
      <p className="page-kicker">Schedule</p>
      <h2 className="page-title">Critical path</h2>
      <p className="lede">Hold points are inspections. Do not cover work that has not been signed off.</p>
      {data.schedule.phases.map((phase) => (
        <div key={phase.id} className={`phase ${phase.status}`}>
          <div className="phase-num">{phase.number}</div>
          <div className="card">
            <span className="pill">{statusLabel(phase.status)}</span>
            <h3>
              {phase.name}
            </h3>
            <p className="muted">{phase.summary}</p>
            <p>
              <strong>Hold:</strong> {phase.holdPoint}
            </p>
            <ul className="list">
              {phase.tasks.map((t) => (
                <li key={t.id}>
                  {t.critical ? <span className="pill now">critical</span> : null} {t.title}{" "}
                  <span className="muted">({statusLabel(t.status)})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </>
  );
}

export function BudgetPage() {
  const totals = budgetTotals(data.budget);
  return (
    <>
      <p className="page-kicker">Budget</p>
      <h2 className="page-title">Estimate, committed, spent</h2>
      <p className="lede">{data.budget.notes}</p>
      <div className="grid grid-3">
        <div className="card">
          <div className="pill">Estimate</div>
          <p className="stat">{money(totals.estimate)}</p>
        </div>
        <div className="card">
          <div className="pill">Spent</div>
          <p className="stat">{money(totals.spent)}</p>
        </div>
        <div className="card">
          <div className="pill">Contingency</div>
          <p className="stat">{money(totals.contingency)}</p>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Line</th>
              <th>Estimate</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {data.budget.lines.map((l) => (
              <tr key={l.id}>
                <td>{l.code}</td>
                <td>{l.name}</td>
                <td>{money(l.estimate)}</td>
                <td className="muted">{l.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function TradesPage() {
  return (
    <>
      <p className="page-kicker">Trades</p>
      <h2 className="page-title">Who you will hire</h2>
      <p className="lede">You are the GC. Licensed trades still do plumbing, electrical, and HVAC unless you personally perform the work on the house you will occupy.</p>
      <div className="grid grid-2">
        {data.trades.map((t) => (
          <div className="card" key={t.id}>
            <span className="pill">{t.status}</span>
            <h3>{t.trade}</h3>
            <p className="muted">{t.scope}</p>
            <p className="muted">Needed in {t.neededIn}. COI: {t.insuranceCoi ? "on file" : "not yet"}.</p>
          </div>
        ))}
      </div>
    </>
  );
}

export function PermitsPage() {
  const p = data.permits;
  return (
    <>
      <p className="page-kicker">Permits</p>
      <h2 className="page-title">Prior approvals, then UCC</h2>
      <p className="lede">{p.notes}</p>
      <p className="muted">{p.authority}</p>
      <div className="card" style={{ marginTop: 16 }}>
        <table>
          <thead>
            <tr>
              <th>Permit</th>
              <th>Agency</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {p.permits.map((row) => (
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>{row.agency}</td>
                <td>{statusLabel(row.status)}</td>
                <td className="muted">{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Inspection hold points</h3>
        <ul className="list">
          {p.inspections.map((i) => (
            <li key={i.id}>
              <strong>{i.name}</strong>
              <div className="muted">{i.notes}</div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function LogPage() {
  return (
    <>
      <p className="page-kicker">Site log</p>
      <h2 className="page-title">What happened</h2>
      {data.logs.map((log) => (
        <div className="card" key={log.id} style={{ marginTop: 16 }}>
          <span className="pill">{log.date}</span>
          <h3>{log.summary}</h3>
          <p className="muted">
            {log.weather} · {log.crew}
          </p>
          <ul>
            {log.workDone.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          {log.followUps.length > 0 ? (
            <p className="muted">Follow-up: {log.followUps.join(" · ")}</p>
          ) : null}
        </div>
      ))}
    </>
  );
}

export function PlaybookPage() {
  return (
    <>
      <p className="page-kicker">Playbook</p>
      <h2 className="page-title">How to owner-build from Cursor</h2>
      {data.playbook.map((ch) => (
        <div className="card" key={ch.id} style={{ marginTop: 16 }}>
          <h3>{ch.title}</h3>
          <p className="muted">{ch.lead}</p>
          {ch.sections.map((s) => (
            <div key={s.heading}>
              <h4>{s.heading}</h4>
              <p className="muted">{s.body}</p>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
