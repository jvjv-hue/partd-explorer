import { Link } from "react-router-dom";
import { data } from "../data";
import { budgetTotals, daysOnJob, money, ownerLabel, statusLabel } from "../lib";

export function CommandPage() {
  const { project, actions, risks, jurisdiction } = {
    project: data.project,
    actions: data.actions,
    risks: data.project.risks,
    jurisdiction: data.jurisdiction,
  };
  const totals = budgetTotals(data.budget);
  const phase = data.schedule.phases.find((p) => p.id === project.currentPhaseId);
  return (
    <>
      <p className="page-kicker">Command</p>
      <h2 className="page-title">You are the general contractor.</h2>
      <p className="lede">
        {project.tagline} Day {daysOnJob(project.startedOn)}. Current phase:{" "}
        {phase?.name ?? project.currentPhaseId}. Land is in Hammonton —{" "}
        <Link to="/hammonton">read the town code digest</Link> before you design.
      </p>
      <div className="grid grid-3">
        <div className="card">
          <div className="pill">Working budget</div>
          <p className="stat">{money(totals.estimate)}</p>
          <p className="muted">{project.budgetNote}</p>
        </div>
        <div className="card">
          <div className="pill now">Open actions</div>
          <p className="stat">{actions.filter((a) => a.status === "open").length}</p>
          <p className="muted">First calls: Construction ext. 108, zoning map, sewer/water in the street.</p>
        </div>
        <div className="card">
          <div className="pill">Code on file</div>
          <p className="stat">021-2024</p>
          <p className="muted">{jurisdiction.municipalCode?.note}</p>
        </div>
      </div>
      <div className="grid grid-2">
        <div className="card">
          <h3>Do next</h3>
          <ul className="list">
            {actions.map((a) => (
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
