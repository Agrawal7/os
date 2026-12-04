window.OS_NUMERICALS = [
  {
    id: "num-rr-2024",
    section: "pyq",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "Round Robin",
    guideId: "cpu",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["A"],
    sourceDetail: "Mid-Term 2024-25 Q6",
    question: "Round Robin numerical: P1(AT 0, BT 5), P2(1,3), P3(2,1), P4(3,2), P5(4,3), Time Quantum = 2. Calculate average Waiting Time and Turnaround Time.",
    answer: `
      <p><strong>Given:</strong> q = 2. Queue rule: jab quantum expire hota hai, naye arrivals pehle queue me jate hain aur preempted process unke baad. Is assumption ko answer me likhna important hai.</p>
      <h4>Gantt chart</h4>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–2</th><th>2–4</th><th>4–5</th><th>5–7</th><th>7–9</th><th>9–11</th><th>11–12</th><th>12–13</th><th>13–14</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P3</td><td class="gantt-proc">P4</td><td class="gantt-proc">P5</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P5</td><td class="gantt-proc">P1</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">2</td><td class="gantt-time">4</td><td class="gantt-time">5</td><td class="gantt-time">7</td><td class="gantt-time">9</td><td class="gantt-time">11</td><td class="gantt-time">12</td><td class="gantt-time">13</td><td class="gantt-time">14</td></tr></tbody></table></div>
      <h4>Process table</h4>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
        <tr><td>P1</td><td>0</td><td>5</td><td>14</td><td>14</td><td>9</td></tr>
        <tr><td>P2</td><td>1</td><td>3</td><td>12</td><td>11</td><td>8</td></tr>
        <tr><td>P3</td><td>2</td><td>1</td><td>5</td><td>3</td><td>2</td></tr>
        <tr><td>P4</td><td>3</td><td>2</td><td>7</td><td>4</td><td>2</td></tr>
        <tr><td>P5</td><td>4</td><td>3</td><td>13</td><td>9</td><td>6</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td></td><td><strong>41</strong></td><td><strong>27</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">Average TAT = 41 ÷ 5 = <strong>8.2</strong><br>Average WT = 27 ÷ 5 = <strong>5.4</strong></div>
      <p><strong>Queue trace:</strong> P1 → P2,P3,P1 → P3,P1,P4,P5,P2 → ... . Har step par remaining burst 2 se kam hota hai; isliye last round me P1, P2, P5, P1 chhote slices me complete hote hain.</p>
      <div class="callout callout-info"><strong>Tie note:</strong> RR boundary par queue order class notes me different ho sakta hai. Method same rahega; apna assumption likhna zaroori hai.</div>
      <div class="revision-strip"><strong>Final answer:</strong> Average TAT = 8.2 time units; Average WT = 5.4 time units.</div>
    `,
    keywords: ["Round Robin", "time quantum", "Gantt chart", "turnaround time", "waiting time", "ready queue"],
    revision: "RR q=2. Gantt 0-2 P1, 2-4 P2, 4-5 P3, 5-7 P4, 7-9 P5, 9-11 P1, 11-12 P2, 12-13 P5, 13-14 P1. Avg TAT 8.2; Avg WT 5.4.",
    variation: "A new table may use q=1, q=3 or ask only average WT; queue-boundary rule must be stated."
  },
  {
    id: "num-srtf-2025",
    section: "pyq",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "SRTF",
    guideId: "cpu",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["C"],
    sourceDetail: "Mid-Term 2025-26 Q6",
    question: "SRTF numerical: P1(AT 0, BT 8), P2(1,4), P3(2,9), P4(3,5). Calculate average Waiting Time and Turnaround Time.",
    answer: `
      <p><strong>SRTF</strong> preemptive SJF hai: har arrival par smallest remaining burst wala process CPU leta hai.</p>
      <h4>Gantt chart</h4>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–1</th><th>1–5</th><th>5–10</th><th>10–17</th><th>17–26</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P4</td><td class="gantt-proc">P1</td><td class="gantt-proc">P3</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">1</td><td class="gantt-time">5</td><td class="gantt-time">10</td><td class="gantt-time">17</td><td class="gantt-time">26</td></tr></tbody></table></div>
      <h4>Step-by-step decisions</h4>
      <ul>
        <li>t=0: only P1 → P1 runs. At t=1, P2 arrives with BT 4 &lt; P1 remaining 7 → P2 preempts P1.</li>
        <li>t=2: P3 arrives (BT 9), P2 remaining 3 → P2 continues.</li>
        <li>t=3: P4 arrives (BT 5), P2 remaining 2 → P2 continues and finishes at t=5.</li>
        <li>t=5: pending P1(7), P3(9), P4(5) → P4 runs 5–10.</li>
        <li>t=10: P1(7) &lt; P3(9) → P1 runs 10–17.</li>
        <li>t=17: P3 runs 17–26.</li>
      </ul>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead><tbody>
        <tr><td>P1</td><td>0</td><td>8</td><td>17</td><td>17</td><td>9</td></tr>
        <tr><td>P2</td><td>1</td><td>4</td><td>5</td><td>4</td><td>0</td></tr>
        <tr><td>P3</td><td>2</td><td>9</td><td>26</td><td>24</td><td>15</td></tr>
        <tr><td>P4</td><td>3</td><td>5</td><td>10</td><td>7</td><td>2</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td></td><td><strong>52</strong></td><td><strong>26</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">Average TAT = 52 ÷ 4 = <strong>13</strong><br>Average WT = 26 ÷ 4 = <strong>6.5</strong></div>
      <div class="revision-strip"><strong>Final answer:</strong> Average TAT = 13; Average WT = 6.5.</div>
    `,
    keywords: ["SRTF", "preemptive SJF", "remaining burst", "Gantt chart", "turnaround time", "waiting time"],
    revision: "SRTF: P1 0-1, P2 1-5, P4 5-10, P1 10-17, P3 17-26. Avg TAT 13; Avg WT 6.5.",
    variation: "A new arrival while a process is running may preempt it; always compare remaining times."
  },
  {
    id: "num-fcfs-sjf-2025",
    section: "pyq",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "FCFS and SJF",
    guideId: "cpu",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["D"],
    sourceDetail: "End-Term 2025-26 Q11",
    question: "CPU scheduling: P1(AT 0, BT 8), P2(1,4), P3(2,9), P4(3,5). Draw FCFS and SJF Gantt charts and calculate average WT and TAT.",
    answer: `
      <p>Dono algorithms non-preemptive hain. FCFS arrival order follow karta hai; SJF CPU free hone par smallest burst choose karta hai.</p>
      <h4>FCFS</h4>
      <p>Order: P1 → P2 → P3 → P4.</p>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–8</th><th>8–12</th><th>12–21</th><th>21–26</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P3</td><td class="gantt-proc">P4</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">8</td><td class="gantt-time">12</td><td class="gantt-time">21</td><td class="gantt-time">26</td></tr></tbody></table></div>
      <h4>SJF (non-preemptive)</h4>
      <p>t=0 par only P1 available, so P1 0–8. At t=8 pending: P2(4), P3(9), P4(5) → P2 8–12, P4 12–17, P3 17–26.</p>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–8</th><th>8–12</th><th>12–17</th><th>17–26</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P4</td><td class="gantt-proc">P3</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">8</td><td class="gantt-time">12</td><td class="gantt-time">17</td><td class="gantt-time">26</td></tr></tbody></table></div>
      <h4>Comparison table</h4>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>BT</th><th>FCFS CT</th><th>FCFS TAT</th><th>FCFS WT</th><th>SJF CT</th><th>SJF TAT</th><th>SJF WT</th></tr></thead><tbody>
        <tr><td>P1</td><td>8</td><td>8</td><td>8</td><td>0</td><td>8</td><td>8</td><td>0</td></tr>
        <tr><td>P2</td><td>4</td><td>12</td><td>11</td><td>7</td><td>12</td><td>11</td><td>7</td></tr>
        <tr><td>P3</td><td>9</td><td>21</td><td>19</td><td>10</td><td>26</td><td>24</td><td>15</td></tr>
        <tr><td>P4</td><td>5</td><td>26</td><td>23</td><td>18</td><td>17</td><td>14</td><td>9</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td><strong>61</strong></td><td><strong>35</strong></td><td></td><td><strong>57</strong></td><td><strong>31</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">FCFS: Avg TAT = 61/4 = <strong>15.25</strong>; Avg WT = 35/4 = <strong>8.75</strong><br>SJF: Avg TAT = 57/4 = <strong>14.25</strong>; Avg WT = 31/4 = <strong>7.75</strong></div>
      <p><strong>Observation:</strong> Is dataset me SJF ka average WT kam hai. P1 initially only process tha, isliye SJF ne bhi use preempt nahi kiya (non-preemptive).</p>
      <div class="revision-strip"><strong>Final answer:</strong> FCFS avg TAT 15.25, avg WT 8.75; SJF avg TAT 14.25, avg WT 7.75.</div>
    `,
    keywords: ["FCFS", "SJF", "non-preemptive", "Gantt chart", "turnaround time", "waiting time", "convoy effect"],
    revision: "FCFS P1-P2-P3-P4: avg TAT 15.25, WT 8.75. SJF P1-P2-P4-P3: avg TAT 14.25, WT 7.75. SJF better here.",
    variation: "May ask only one algorithm, or a preemptive SJF variant (SRTF)."
  },
  {
    id: "num-sjf-2026",
    section: "pyq",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "SJF",
    guideId: "cpu",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["E"],
    sourceDetail: "Mid-Term 2026-27 Q5",
    question: "Non-preemptive SJF: P1(AT 0, BT 5), P2(1,3), P3(2,4), P4(4,1). Calculate Completion Time, Turnaround Time and Waiting Time for each process.",
    answer: `
      <p>Non-preemptive SJF: CPU free hone par available processes me shortest burst choose karo. P1 already t=0 par start ho chuka hai, isliye preempt nahi hoga.</p>
      <h4>Gantt chart</h4>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–5</th><th>5–6</th><th>6–9</th><th>9–13</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P4</td><td class="gantt-proc">P2</td><td class="gantt-proc">P3</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">5</td><td class="gantt-time">6</td><td class="gantt-time">9</td><td class="gantt-time">13</td></tr></tbody></table></div>
      <p>At t=5, pending P2(3), P3(4), P4(1) → P4 shortest, then P2, then P3.</p>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead><tbody>
        <tr><td>P1</td><td>0</td><td>5</td><td>5</td><td>5</td><td>0</td></tr>
        <tr><td>P2</td><td>1</td><td>3</td><td>9</td><td>8</td><td>5</td></tr>
        <tr><td>P3</td><td>2</td><td>4</td><td>13</td><td>11</td><td>7</td></tr>
        <tr><td>P4</td><td>4</td><td>1</td><td>6</td><td>2</td><td>1</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td></td><td><strong>26</strong></td><td><strong>13</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">Average TAT = 26 ÷ 4 = <strong>6.5</strong><br>Average WT = 13 ÷ 4 = <strong>3.25</strong></div>
      <div class="revision-strip"><strong>Final answer:</strong> CT = P1 5, P2 9, P3 13, P4 6. TAT = 5, 8, 11, 2. WT = 0, 5, 7, 1. Avg TAT 6.5; Avg WT 3.25.</div>
    `,
    keywords: ["SJF", "non-preemptive", "completion time", "turnaround time", "waiting time", "Gantt chart"],
    revision: "P1 0-5, P4 5-6, P2 6-9, P3 9-13. Avg TAT 6.5; Avg WT 3.25.",
    variation: "May ask CT only, or use different arrival times that make SJF choose differently."
  },
  {
    id: "num-priority-predicted",
    section: "predicted",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "Priority Scheduling",
    guideId: "cpu",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: [],
    sourceDetail: "Prediction: new numerical variation based on the syllabus priority-scheduling topic",
    question: "PREDICTED: Non-preemptive priority scheduling. P1(AT 0, BT 4, priority 3), P2(1,3, priority 1), P3(2,5, priority 4), P4(3,2, priority 2). Lower number = higher priority. Calculate average TAT and WT.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Ye actual supplied PYQ nahi hai; priority scheduling syllabus me hai aur CPU numerical pattern ka natural variation hai.</div>
      <p><strong>Rule:</strong> Lower priority number = higher priority. Non-preemptive: current process complete hone tak chalega.</p>
      <h4>Gantt chart</h4>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–4</th><th>4–7</th><th>7–9</th><th>9–14</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P4</td><td class="gantt-proc">P3</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">4</td><td class="gantt-time">7</td><td class="gantt-time">9</td><td class="gantt-time">14</td></tr></tbody></table></div>
      <p>t=0 only P1 available → 0–4. At t=4 pending P2(priority 1), P3(4), P4(2) → P2, then P4, then P3.</p>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>Priority</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead><tbody>
        <tr><td>P1</td><td>0</td><td>4</td><td>3</td><td>4</td><td>4</td><td>0</td></tr>
        <tr><td>P2</td><td>1</td><td>3</td><td>1</td><td>7</td><td>6</td><td>3</td></tr>
        <tr><td>P3</td><td>2</td><td>5</td><td>4</td><td>14</td><td>12</td><td>7</td></tr>
        <tr><td>P4</td><td>3</td><td>2</td><td>2</td><td>9</td><td>6</td><td>4</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td></td><td></td><td><strong>28</strong></td><td><strong>14</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">Average TAT = 28/4 = <strong>7</strong><br>Average WT = 14/4 = <strong>3.5</strong></div>
      <p><strong>Starvation note:</strong> Agar P3 se bhi lower priority wale processes continuously aate rahein, P3 starve kar sakta hai; aging solution hai.</p>
      <div class="revision-strip"><strong>Final answer:</strong> P1→P2→P4→P3. Avg TAT 7; Avg WT 3.5.</div>
    `,
    keywords: ["priority scheduling", "non-preemptive", "lower number higher priority", "aging", "starvation", "TAT", "WT"],
    revision: "Priority (smaller = higher): P1 0-4, P2 4-7, P4 7-9, P3 9-14. Avg TAT 7, WT 3.5.",
    variation: "Could be preemptive; then re-evaluate priority at every arrival."
  },
  {
    id: "num-hrrn-predicted",
    section: "predicted",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "HRRN",
    guideId: "cpu",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: [],
    sourceDetail: "Prediction: HRRN numerical (syllabus explicitly includes HRRN)",
    question: "PREDICTED: HRRN scheduling. P1(AT 0, BT 3), P2(2,6), P3(4,4), P4(6,5). Calculate the schedule, average TAT and average WT.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> HRRN official syllabus me hai; supplied papers me direct numerical nahi tha. Formula-based answer ready rakho.</div>
      <p><strong>Formula:</strong> Response Ratio = (WT + BT) ÷ BT = 1 + WT/BT. CPU free hone par highest ratio choose hota hai; HRRN non-preemptive hai.</p>
      <h4>Step-by-step</h4>
      <ul>
        <li>t=0: only P1 → P1 0–3.</li>
        <li>t=3: only P2 has arrived (P3 at4, P4 at6) → P2 3–9.</li>
        <li>t=9: P3 waiting = 9−4 = 5; ratio = (5+4)/4 = 2.25. P4 waiting = 9−6 = 3; ratio = (3+5)/5 = 1.6. P3 wins.</li>
        <li>P3 9–13, then P4 13–18.</li>
      </ul>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–3</th><th>3–9</th><th>9–13</th><th>13–18</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P3</td><td class="gantt-proc">P4</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">3</td><td class="gantt-time">9</td><td class="gantt-time">13</td><td class="gantt-time">18</td></tr></tbody></table></div>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead><tbody>
        <tr><td>P1</td><td>0</td><td>3</td><td>3</td><td>3</td><td>0</td></tr>
        <tr><td>P2</td><td>2</td><td>6</td><td>9</td><td>7</td><td>1</td></tr>
        <tr><td>P3</td><td>4</td><td>4</td><td>13</td><td>9</td><td>5</td></tr>
        <tr><td>P4</td><td>6</td><td>5</td><td>18</td><td>12</td><td>7</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td></td><td><strong>31</strong></td><td><strong>13</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">Average TAT = 31/4 = <strong>7.75</strong><br>Average WT = 13/4 = <strong>3.25</strong></div>
      <div class="revision-strip"><strong>Final answer:</strong> P1→P2→P3→P4. At t=9 P3 ratio 2.25 &gt; P4 ratio 1.6. Avg TAT 7.75; Avg WT 3.25.</div>
    `,
    keywords: ["HRRN", "response ratio", "waiting time", "burst time", "non-preemptive", "starvation"],
    revision: "HRRN ratio (WT+BT)/BT. P1 0-3, P2 3-9, P3 9-13, P4 13-18. Avg TAT 7.75, WT 3.25.",
    variation: "At a time instant, show ratio for every ready process before choosing."
  },
  {
    id: "num-rr-practice",
    section: "predicted",
    module: "I",
    topic: "CPU Scheduling",
    algorithm: "Round Robin",
    guideId: "cpu",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: [],
    sourceDetail: "Prediction: new Round-Robin practice with a different dataset",
    question: "PREDICTED: Round Robin, q=2. P1(AT 0, BT 4), P2(1,5), P3(2,2). Calculate average TAT and WT.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> New RR practice; not a supplied PYQ.</div>
      <p>Queue rule: arrival boundary par naye processes pehle, phir preempted process. q=2.</p>
      <h4>Gantt chart</h4>
      <div class="table-wrap"><table class="gantt-table"><thead><tr><th>Time</th><th>0–2</th><th>2–4</th><th>4–6</th><th>6–8</th><th>8–11</th></tr></thead><tbody><tr><td>Process</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td><td class="gantt-proc">P3</td><td class="gantt-proc">P1</td><td class="gantt-proc">P2</td></tr><tr><td>Time</td><td class="gantt-time">0</td><td class="gantt-time">2</td><td class="gantt-time">4</td><td class="gantt-time">6</td><td class="gantt-time">8</td><td class="gantt-time">11</td></tr></tbody></table></div>
      <p>P1 0–2 (remaining 2); at t=2 P2 and P3 are ready. P2 2–4 (remaining 3), P3 4–6 completes, P1 6–8 completes, P2 8–11 completes.</p>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT</th><th>WT</th></tr></thead><tbody>
        <tr><td>P1</td><td>0</td><td>4</td><td>8</td><td>8</td><td>4</td></tr>
        <tr><td>P2</td><td>1</td><td>5</td><td>11</td><td>10</td><td>5</td></tr>
        <tr><td>P3</td><td>2</td><td>2</td><td>6</td><td>4</td><td>2</td></tr>
        <tr><td><strong>Total</strong></td><td></td><td></td><td></td><td><strong>22</strong></td><td><strong>11</strong></td></tr>
      </tbody></table></div>
      <div class="formula-box">Average TAT = 22/3 = <strong>7.33</strong><br>Average WT = 11/3 = <strong>3.67</strong></div>
      <div class="revision-strip"><strong>Final answer:</strong> Avg TAT ≈ 7.33; Avg WT ≈ 3.67.</div>
    `,
    keywords: ["Round Robin", "time quantum", "ready queue", "average TAT", "average WT"],
    revision: "q=2: P1 0-2, P2 2-4, P3 4-6, P1 6-8, P2 8-11. Avg TAT 7.33; Avg WT 3.67.",
    variation: "Change q to 1 or 3; queue order at arrival boundaries changes completion times."
  },
  {
    id: "num-bankers-2024",
    section: "pyq",
    module: "I",
    topic: "Deadlock Avoidance",
    algorithm: "Banker's Algorithm",
    guideId: "bankers",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["B", "E"],
    sourceDetail: "End-Term 2024-25 Q3; Mid-Term 2026-27 Q8 (same dataset)",
    question: "Banker's Algorithm: Allocation P0(0,1,0), P1(2,0,0), P2(3,0,2), P3(2,1,1), P4(0,0,2); Maximum P0(7,5,3), P1(3,2,2), P2(9,0,2), P3(2,2,2), P4(4,3,3); Available (3,3,2). Calculate the Need matrix and a safe sequence.",
    answer: `
      <p><strong>Step 1: Need = Maximum − Allocation</strong></p>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>Allocation</th><th>Maximum</th><th>Need</th></tr></thead><tbody>
        <tr><td>P0</td><td>0 1 0</td><td>7 5 3</td><td><strong>7 4 3</strong></td></tr>
        <tr><td>P1</td><td>2 0 0</td><td>3 2 2</td><td><strong>1 2 2</strong></td></tr>
        <tr><td>P2</td><td>3 0 2</td><td>9 0 2</td><td><strong>6 0 0</strong></td></tr>
        <tr><td>P3</td><td>2 1 1</td><td>2 2 2</td><td><strong>0 1 1</strong></td></tr>
        <tr><td>P4</td><td>0 0 2</td><td>4 3 3</td><td><strong>4 3 1</strong></td></tr>
      </tbody></table></div>
      <p><strong>Step 2: Safety check.</strong> Work initially = Available = (3,3,2).</p>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Need</th><th>Work before</th><th>Allocation</th><th>Work after</th><th>Finish</th></tr></thead><tbody>
        <tr><td>1</td><td>P1</td><td>1 2 2</td><td>3 3 2</td><td>2 0 0</td><td>5 3 2</td><td>true</td></tr>
        <tr><td>2</td><td>P3</td><td>0 1 1</td><td>5 3 2</td><td>2 1 1</td><td>7 4 3</td><td>true</td></tr>
        <tr><td>3</td><td>P4</td><td>4 3 1</td><td>7 4 3</td><td>0 0 2</td><td>7 4 5</td><td>true</td></tr>
        <tr><td>4</td><td>P0</td><td>7 4 3</td><td>7 4 5</td><td>0 1 0</td><td>7 5 5</td><td>true</td></tr>
        <tr><td>5</td><td>P2</td><td>6 0 0</td><td>7 5 5</td><td>3 0 2</td><td>10 5 7</td><td>true</td></tr>
      </tbody></table></div>
      <div class="formula-box">Safe sequence: <strong>P1 → P3 → P4 → P0 → P2</strong><br>Final Work = (10,5,7)</div>
      <p><strong>Verification:</strong> Har step me chosen process ki Need Work se component-wise ≤ hai. Sab Finish true ho gaye, isliye system <strong>safe state</strong> me hai.</p>
      <div class="callout callout-info"><strong>Multiple safe sequences:</strong> P3 need (0,1,1) initially bhi fit hoti hai, so another valid start possible hai. Ek valid sequence likhna sufficient hai if checks shown; teacher ka expected order different ho sakta hai.</div>
      <div class="revision-strip"><strong>Final answer:</strong> Need = (7,4,3), (1,2,2), (6,0,0), (0,1,1), (4,3,1). Safe sequence: P1, P3, P4, P0, P2.</div>
    `,
    keywords: ["Banker's algorithm", "Need matrix", "Available", "Work", "Finish", "safe sequence", "safe state", "deadlock avoidance"],
    revision: "Need = Max−Alloc. Work=3,3,2. Sequence P1→P3→P4→P0→P2. Final Work 10,5,7. Safe.",
    variation: "May add a resource request or ask whether a given sequence is safe."
  },
  {
    id: "num-bankers-2025",
    section: "pyq",
    module: "I",
    topic: "Deadlock Avoidance",
    algorithm: "Banker's Algorithm",
    guideId: "bankers",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["C"],
    sourceDetail: "Mid-Term 2025-26 Q8",
    question: "Banker's Algorithm: Allocation P0(1,2,1), P1(2,0,1), P2(3,1,0), P3(1,3,2), P4(0,0,2); Maximum P0(6,4,3), P1(4,2,2), P2(7,3,2), P3(3,4,3), P4(5,2,4); Available (2,2,1). Calculate Need and a safe sequence.",
    answer: `
      <h4>Need matrix</h4>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>Allocation</th><th>Maximum</th><th>Need</th></tr></thead><tbody>
        <tr><td>P0</td><td>1 2 1</td><td>6 4 3</td><td><strong>5 2 2</strong></td></tr>
        <tr><td>P1</td><td>2 0 1</td><td>4 2 2</td><td><strong>2 2 1</strong></td></tr>
        <tr><td>P2</td><td>3 1 0</td><td>7 3 2</td><td><strong>4 2 2</strong></td></tr>
        <tr><td>P3</td><td>1 3 2</td><td>3 4 3</td><td><strong>2 1 1</strong></td></tr>
        <tr><td>P4</td><td>0 0 2</td><td>5 2 4</td><td><strong>5 2 2</strong></td></tr>
      </tbody></table></div>
      <h4>Safety check</h4>
      <p>Initial Work = Available = (2,2,1).</p>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Need</th><th>Work before</th><th>Allocation</th><th>Work after</th><th>Finish</th></tr></thead><tbody>
        <tr><td>1</td><td>P1</td><td>2 2 1</td><td>2 2 1</td><td>2 0 1</td><td>4 2 2</td><td>true</td></tr>
        <tr><td>2</td><td>P3</td><td>2 1 1</td><td>4 2 2</td><td>1 3 2</td><td>5 5 4</td><td>true</td></tr>
        <tr><td>3</td><td>P4</td><td>5 2 2</td><td>5 5 4</td><td>0 0 2</td><td>5 5 6</td><td>true</td></tr>
        <tr><td>4</td><td>P0</td><td>5 2 2</td><td>5 5 6</td><td>1 2 1</td><td>6 6 7</td><td>true</td></tr>
        <tr><td>5</td><td>P2</td><td>4 2 2</td><td>6 6 7</td><td>3 1 0</td><td>9 8 7</td><td>true</td></tr>
      </tbody></table></div>
      <div class="formula-box">Safe sequence: <strong>P1 → P3 → P4 → P0 → P2</strong><br>Final Work = (9,8,7)</div>
      <p><strong>Check:</strong> P3 initially bhi (2,1,1) ≤ (2,2,1) fit hota hai, so P3,P1,P4,P0,P2 bhi valid ho sakta hai. Sequence unique nahi hoti.</p>
      <div class="revision-strip"><strong>Final answer:</strong> Need = (5,2,2), (2,2,1), (4,2,2), (2,1,1), (5,2,2). Safe sequence: P1, P3, P4, P0, P2.</div>
    `,
    keywords: ["Banker's algorithm", "Need", "Work", "safe sequence", "Available", "deadlock avoidance"],
    revision: "Need = 5,2,2; 2,2,1; 4,2,2; 2,1,1; 5,2,2. Safe: P1→P3→P4→P0→P2.",
    variation: "May ask if a new request can be granted; re-run safety after pretend allocation."
  },
  {
    id: "num-bankers-request-predicted",
    section: "predicted",
    module: "I",
    topic: "Deadlock Avoidance",
    algorithm: "Banker's Algorithm",
    guideId: "bankers",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: [],
    sourceDetail: "Prediction: resource-request variation of the repeated Banker's numerical",
    question: "PREDICTED: Using the End 2024-25 Banker's dataset, P1 requests (1,0,2). Check whether the request can be granted immediately.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Ye actual PYQ nahi hai; repeated Banker's dataset ka request-based variation hai.</div>
      <p><strong>Initial state:</strong> Available = (3,3,2); P1 Need = (1,2,2); P1 Allocation = (2,0,0).</p>
      <h4>Step 1: Request validity</h4>
      <ul>
        <li>Request (1,0,2) ≤ Need (1,2,2) → valid.</li>
        <li>Request (1,0,2) ≤ Available (3,3,2) → resources available.</li>
      </ul>
      <h4>Step 2: Pretend allocation</h4>
      <div class="formula-box">Available = (3,3,2) − (1,0,2) = <strong>(2,3,0)</strong><br>Allocation(P1) = (2,0,0) + (1,0,2) = <strong>(3,0,2)</strong><br>Need(P1) = (1,2,2) − (1,0,2) = <strong>(0,2,0)</strong></div>
      <div class="table-wrap"><table><thead><tr><th>Process</th><th>Need after request</th></tr></thead><tbody>
        <tr><td>P0</td><td>7 4 3</td></tr>
        <tr><td>P1</td><td><strong>0 2 0</strong></td></tr>
        <tr><td>P2</td><td>6 0 0</td></tr>
        <tr><td>P3</td><td>0 1 1</td></tr>
        <tr><td>P4</td><td>4 3 1</td></tr>
      </tbody></table></div>
      <h4>Step 3: Safety check</h4>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Need</th><th>Work before</th><th>Work after</th></tr></thead><tbody>
        <tr><td>1</td><td>P1</td><td>0 2 0</td><td>2 3 0</td><td>5 3 2</td></tr>
        <tr><td>2</td><td>P3</td><td>0 1 1</td><td>5 3 2</td><td>7 4 3</td></tr>
        <tr><td>3</td><td>P4</td><td>4 3 1</td><td>7 4 3</td><td>7 4 5</td></tr>
        <tr><td>4</td><td>P0</td><td>7 4 3</td><td>7 4 5</td><td>7 5 5</td></tr>
        <tr><td>5</td><td>P2</td><td>6 0 0</td><td>7 5 5</td><td>10 5 7</td></tr>
      </tbody></table></div>
      <p>Safe sequence after request: <strong>P1 → P3 → P4 → P0 → P2</strong>. State safe hai, isliye request <strong>grant</strong> ki ja sakti hai.</p>
      <div class="revision-strip"><strong>Final answer:</strong> Request ≤ Need and ≤ Available; after pretend allocation safe sequence exists, so grant the request.</div>
    `,
    keywords: ["Banker's request", "Request ≤ Need", "Request ≤ Available", "pretend allocation", "safe state", "grant"],
    revision: "P1 requests 1,0,2. After grant Available 2,3,0; safe sequence P1→P3→P4→P0→P2. Grant.",
    variation: "A request that leaves no safe sequence must be made to wait, even if resources are available."
  },
  {
    id: "num-page-lru-opt-2024",
    section: "pyq",
    module: "I",
    topic: "Page Replacement",
    algorithm: "LRU and Optimal",
    guideId: "page",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["B"],
    sourceDetail: "End-Term 2024-25 Q2",
    question: "Demand paging with 5 frames. Reference string: 3, 8, 2, 3, 9, 1, 6, 3, 8, 9, 3, 6, 2, 1, 3. Calculate page faults using LRU and Optimal.",
    answer: `
      <p><strong>Given:</strong> 5 frames, initially empty. F = fault, H = hit. LRU victim = least recently used; Optimal victim = page whose next use is farthest (never = infinity).</p>
      <h4>LRU</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames after</th><th>Evicted</th></tr></thead><tbody>
        <tr><td>1</td><td>3</td><td>F</td><td>3</td><td>—</td></tr>
        <tr><td>2</td><td>8</td><td>F</td><td>3, 8</td><td>—</td></tr>
        <tr><td>3</td><td>2</td><td>F</td><td>3, 8, 2</td><td>—</td></tr>
        <tr><td>4</td><td>3</td><td>H</td><td>3, 8, 2</td><td>—</td></tr>
        <tr><td>5</td><td>9</td><td>F</td><td>3, 8, 2, 9</td><td>—</td></tr>
        <tr><td>6</td><td>1</td><td>F</td><td>3, 8, 2, 9, 1</td><td>—</td></tr>
        <tr><td>7</td><td>6</td><td>F</td><td>3, 6, 2, 9, 1</td><td>8</td></tr>
        <tr><td>8</td><td>3</td><td>H</td><td>3, 6, 2, 9, 1</td><td>—</td></tr>
        <tr><td>9</td><td>8</td><td>F</td><td>3, 6, 8, 9, 1</td><td>2</td></tr>
        <tr><td>10</td><td>9</td><td>H</td><td>3, 6, 8, 9, 1</td><td>—</td></tr>
        <tr><td>11</td><td>3</td><td>H</td><td>3, 6, 8, 9, 1</td><td>—</td></tr>
        <tr><td>12</td><td>6</td><td>H</td><td>3, 6, 8, 9, 1</td><td>—</td></tr>
        <tr><td>13</td><td>2</td><td>F</td><td>3, 6, 8, 9, 2</td><td>1</td></tr>
        <tr><td>14</td><td>1</td><td>F</td><td>3, 6, 1, 9, 2</td><td>8</td></tr>
        <tr><td>15</td><td>3</td><td>H</td><td>3, 6, 1, 9, 2</td><td>—</td></tr>
      </tbody></table></div>
      <p><strong>LRU page faults = 9</strong> (hits = 6).</p>
      <h4>Optimal</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames after</th><th>Evicted / reason</th></tr></thead><tbody>
        <tr><td>1</td><td>3</td><td>F</td><td>3</td><td>—</td></tr>
        <tr><td>2</td><td>8</td><td>F</td><td>3, 8</td><td>—</td></tr>
        <tr><td>3</td><td>2</td><td>F</td><td>3, 8, 2</td><td>—</td></tr>
        <tr><td>4</td><td>3</td><td>H</td><td>3, 8, 2</td><td>—</td></tr>
        <tr><td>5</td><td>9</td><td>F</td><td>3, 8, 2, 9</td><td>—</td></tr>
        <tr><td>6</td><td>1</td><td>F</td><td>3, 8, 2, 9, 1</td><td>—</td></tr>
        <tr><td>7</td><td>6</td><td>F</td><td>3, 8, 2, 9, 6</td><td>1; next use at 14</td></tr>
        <tr><td>8</td><td>3</td><td>H</td><td>3, 8, 2, 9, 6</td><td>—</td></tr>
        <tr><td>9</td><td>8</td><td>H</td><td>3, 8, 2, 9, 6</td><td>—</td></tr>
        <tr><td>10</td><td>9</td><td>H</td><td>3, 8, 2, 9, 6</td><td>—</td></tr>
        <tr><td>11</td><td>3</td><td>H</td><td>3, 8, 2, 9, 6</td><td>—</td></tr>
        <tr><td>12</td><td>6</td><td>H</td><td>3, 8, 2, 9, 6</td><td>—</td></tr>
        <tr><td>13</td><td>2</td><td>H</td><td>3, 8, 2, 9, 6</td><td>—</td></tr>
        <tr><td>14</td><td>1</td><td>F</td><td>3, 1, 2, 9, 6</td><td>8; no future use (tie)</td></tr>
        <tr><td>15</td><td>3</td><td>H</td><td>3, 1, 2, 9, 6</td><td>—</td></tr>
      </tbody></table></div>
      <p><strong>Optimal page faults = 7</strong> (hits = 8).</p>
      <div class="formula-box">LRU faults = <strong>9</strong>; Optimal faults = <strong>7</strong>; difference = 2.</div>
      <p><strong>Why Optimal is better:</strong> At reference 7, Optimal evicts page 1 because its next use is latest; LRU evicts page 8 because it is least recently used. At reference 14, Optimal can evict a page with no future use.</p>
      <div class="revision-strip"><strong>Final answer:</strong> LRU = 9 faults, Optimal = 7 faults. Show F/H and frames for full marks.</div>
    `,
    keywords: ["demand paging", "LRU", "Optimal", "page fault", "frames", "reference string", "eviction"],
    revision: "5 frames. LRU 9 faults; Optimal 7 faults. Optimal evicts farthest-future page; LRU uses least recent.",
    variation: "A different reference string or frame count may be used; count F marks carefully."
  },
  {
    id: "num-optimal-2025",
    section: "pyq",
    module: "I",
    topic: "Page Replacement",
    algorithm: "Optimal",
    guideId: "page",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["D"],
    sourceDetail: "End-Term 2025-26 Q7",
    question: "Optimal page replacement with three initially empty frames. Reference string: 1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 6, 3, 2, 1, 2, 3, 6. Calculate page faults.",
    answer: `
      <p><strong>Given:</strong> 3 frames, initially empty. Optimal evicts the page whose next use is farthest; if never used again, evict it first. Ties can be broken by frame order; fault count remains optimal.</p>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames after</th><th>Victim / reason</th></tr></thead><tbody>
        <tr><td>1</td><td>1</td><td>F</td><td>1</td><td>—</td></tr>
        <tr><td>2</td><td>2</td><td>F</td><td>1, 2</td><td>—</td></tr>
        <tr><td>3</td><td>3</td><td>F</td><td>1, 2, 3</td><td>—</td></tr>
        <tr><td>4</td><td>4</td><td>F</td><td>1, 2, 4</td><td>3; next use at 12</td></tr>
        <tr><td>5</td><td>2</td><td>H</td><td>1, 2, 4</td><td>—</td></tr>
        <tr><td>6</td><td>1</td><td>H</td><td>1, 2, 4</td><td>—</td></tr>
        <tr><td>7</td><td>5</td><td>F</td><td>1, 2, 5</td><td>4; never used again</td></tr>
        <tr><td>8</td><td>6</td><td>F</td><td>1, 2, 6</td><td>5; never used again</td></tr>
        <tr><td>9</td><td>2</td><td>H</td><td>1, 2, 6</td><td>—</td></tr>
        <tr><td>10</td><td>1</td><td>H</td><td>1, 2, 6</td><td>—</td></tr>
        <tr><td>11</td><td>2</td><td>H</td><td>1, 2, 6</td><td>—</td></tr>
        <tr><td>12</td><td>3</td><td>F</td><td>3, 2, 6</td><td>1; next use at 16</td></tr>
        <tr><td>13</td><td>6</td><td>H</td><td>3, 2, 6</td><td>—</td></tr>
        <tr><td>14</td><td>3</td><td>H</td><td>3, 2, 6</td><td>—</td></tr>
        <tr><td>15</td><td>2</td><td>H</td><td>3, 2, 6</td><td>—</td></tr>
        <tr><td>16</td><td>1</td><td>F</td><td>3, 2, 1</td><td>6; next use at 19</td></tr>
        <tr><td>17</td><td>2</td><td>H</td><td>3, 2, 1</td><td>—</td></tr>
        <tr><td>18</td><td>3</td><td>H</td><td>3, 2, 1</td><td>—</td></tr>
        <tr><td>19</td><td>6</td><td>F</td><td>6, 2, 1</td><td>3; no future use (tie)</td></tr>
      </tbody></table></div>
      <p><strong>Fault count:</strong> F at references 1,2,3,4,7,8,12,16,19 = <strong>9 page faults</strong>. Hits = 10.</p>
      <div class="callout callout-info"><strong>Tie note:</strong> Reference 19 par kisi bhi current page ka future use nahi hai; kisi bhi victim se fault count 9 hi rahega. Frame order/lowest page choose karna fine hai.</div>
      <div class="revision-strip"><strong>Final answer:</strong> Optimal page faults = 9 (out of 19 references).</div>
    `,
    keywords: ["Optimal page replacement", "page fault", "future use", "frames", "reference string", "tie"],
    revision: "3 frames, 19 refs. Faults at 1,2,3,4,7,8,12,16,19 = 9. Hits 10.",
    variation: "May give 4 frames or ask to compare with FIFO/LRU."
  },
  {
    id: "num-page-fifo-lru-assignment",
    section: "important",
    module: "I",
    topic: "Page Replacement",
    algorithm: "FIFO and LRU",
    guideId: "page",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q21",
    question: "Page replacement with 3 frames. Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2. Calculate FIFO and LRU page faults and show frame allocation.",
    answer: `
      <p><strong>Given:</strong> 3 frames, initially empty. F = fault, H = hit.</p>
      <h4>FIFO</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames after</th><th>Evicted</th></tr></thead><tbody>
        <tr><td>1</td><td>7</td><td>F</td><td>7</td><td>—</td></tr>
        <tr><td>2</td><td>0</td><td>F</td><td>7, 0</td><td>—</td></tr>
        <tr><td>3</td><td>1</td><td>F</td><td>7, 0, 1</td><td>—</td></tr>
        <tr><td>4</td><td>2</td><td>F</td><td>0, 1, 2</td><td>7</td></tr>
        <tr><td>5</td><td>0</td><td>H</td><td>0, 1, 2</td><td>—</td></tr>
        <tr><td>6</td><td>3</td><td>F</td><td>1, 2, 3</td><td>0</td></tr>
        <tr><td>7</td><td>0</td><td>F</td><td>2, 3, 0</td><td>1</td></tr>
        <tr><td>8</td><td>4</td><td>F</td><td>3, 0, 4</td><td>2</td></tr>
        <tr><td>9</td><td>2</td><td>F</td><td>0, 4, 2</td><td>3</td></tr>
        <tr><td>10</td><td>3</td><td>F</td><td>4, 2, 3</td><td>0</td></tr>
        <tr><td>11</td><td>0</td><td>F</td><td>2, 3, 0</td><td>4</td></tr>
        <tr><td>12</td><td>3</td><td>H</td><td>2, 3, 0</td><td>—</td></tr>
        <tr><td>13</td><td>2</td><td>H</td><td>2, 3, 0</td><td>—</td></tr>
      </tbody></table></div>
      <p><strong>FIFO faults = 10</strong>; hits = 3.</p>
      <h4>LRU</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames after</th><th>Evicted</th></tr></thead><tbody>
        <tr><td>1</td><td>7</td><td>F</td><td>7</td><td>—</td></tr>
        <tr><td>2</td><td>0</td><td>F</td><td>7, 0</td><td>—</td></tr>
        <tr><td>3</td><td>1</td><td>F</td><td>7, 0, 1</td><td>—</td></tr>
        <tr><td>4</td><td>2</td><td>F</td><td>2, 0, 1</td><td>7</td></tr>
        <tr><td>5</td><td>0</td><td>H</td><td>2, 0, 1</td><td>—</td></tr>
        <tr><td>6</td><td>3</td><td>F</td><td>2, 0, 3</td><td>1</td></tr>
        <tr><td>7</td><td>0</td><td>H</td><td>2, 0, 3</td><td>—</td></tr>
        <tr><td>8</td><td>4</td><td>F</td><td>4, 0, 3</td><td>2</td></tr>
        <tr><td>9</td><td>2</td><td>F</td><td>4, 0, 2</td><td>3</td></tr>
        <tr><td>10</td><td>3</td><td>F</td><td>4, 3, 2</td><td>0</td></tr>
        <tr><td>11</td><td>0</td><td>F</td><td>0, 3, 2</td><td>4</td></tr>
        <tr><td>12</td><td>3</td><td>H</td><td>0, 3, 2</td><td>—</td></tr>
        <tr><td>13</td><td>2</td><td>H</td><td>0, 3, 2</td><td>—</td></tr>
      </tbody></table></div>
      <p><strong>LRU faults = 9</strong>; hits = 4.</p>
      <div class="formula-box">FIFO = <strong>10</strong> page faults; LRU = <strong>9</strong> page faults.</div>
      <div class="revision-strip"><strong>Final answer:</strong> FIFO 10 faults, LRU 9 faults. Show frame table; do not only write totals.</div>
    `,
    keywords: ["FIFO", "LRU", "page faults", "frame allocation", "reference string", "page replacement"],
    revision: "3 frames, string 7,0,1,2,0,3,0,4,2,3,0,3,2. FIFO 10 faults; LRU 9.",
    variation: "May ask Optimal too; compare counts."
  },
  {
    id: "num-page-practice-predicted",
    section: "predicted",
    module: "I",
    topic: "Page Replacement",
    algorithm: "FIFO, LRU, Optimal",
    guideId: "page",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: [],
    sourceDetail: "Prediction: new page-replacement practice with all three algorithms",
    question: "PREDICTED: 3 frames, reference string 1, 3, 0, 3, 5, 6, 3, 1, 0, 5, 2, 4. Calculate page faults for FIFO, LRU and Optimal.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Ye actual PYQ nahi hai; same syllabus algorithms par naya practice set hai.</div>
      <h4>FIFO</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames</th><th>Evicted</th></tr></thead><tbody>
        <tr><td>1</td><td>1</td><td>F</td><td>1</td><td>—</td></tr><tr><td>2</td><td>3</td><td>F</td><td>1,3</td><td>—</td></tr><tr><td>3</td><td>0</td><td>F</td><td>1,3,0</td><td>—</td></tr><tr><td>4</td><td>3</td><td>H</td><td>1,3,0</td><td>—</td></tr><tr><td>5</td><td>5</td><td>F</td><td>3,0,5</td><td>1</td></tr><tr><td>6</td><td>6</td><td>F</td><td>0,5,6</td><td>3</td></tr><tr><td>7</td><td>3</td><td>F</td><td>5,6,3</td><td>0</td></tr><tr><td>8</td><td>1</td><td>F</td><td>6,3,1</td><td>5</td></tr><tr><td>9</td><td>0</td><td>F</td><td>3,1,0</td><td>6</td></tr><tr><td>10</td><td>5</td><td>F</td><td>1,0,5</td><td>3</td></tr><tr><td>11</td><td>2</td><td>F</td><td>0,5,2</td><td>1</td></tr><tr><td>12</td><td>4</td><td>F</td><td>5,2,4</td><td>0</td></tr>
      </tbody></table></div>
      <p><strong>FIFO = 11 faults.</strong></p>
      <h4>LRU</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames</th><th>Evicted</th></tr></thead><tbody>
        <tr><td>1</td><td>1</td><td>F</td><td>1</td><td>—</td></tr><tr><td>2</td><td>3</td><td>F</td><td>1,3</td><td>—</td></tr><tr><td>3</td><td>0</td><td>F</td><td>1,3,0</td><td>—</td></tr><tr><td>4</td><td>3</td><td>H</td><td>1,3,0</td><td>—</td></tr><tr><td>5</td><td>5</td><td>F</td><td>5,3,0</td><td>1</td></tr><tr><td>6</td><td>6</td><td>F</td><td>5,3,6</td><td>0</td></tr><tr><td>7</td><td>3</td><td>H</td><td>5,3,6</td><td>—</td></tr><tr><td>8</td><td>1</td><td>F</td><td>1,3,6</td><td>5</td></tr><tr><td>9</td><td>0</td><td>F</td><td>1,3,0</td><td>6</td></tr><tr><td>10</td><td>5</td><td>F</td><td>1,5,0</td><td>3</td></tr><tr><td>11</td><td>2</td><td>F</td><td>2,5,0</td><td>1</td></tr><tr><td>12</td><td>4</td><td>F</td><td>2,5,4</td><td>0</td></tr>
      </tbody></table></div>
      <p><strong>LRU = 10 faults.</strong></p>
      <h4>Optimal</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>#</th><th>Ref</th><th>F/H</th><th>Frames</th><th>Victim / reason</th></tr></thead><tbody>
        <tr><td>1</td><td>1</td><td>F</td><td>1</td><td>—</td></tr><tr><td>2</td><td>3</td><td>F</td><td>1,3</td><td>—</td></tr><tr><td>3</td><td>0</td><td>F</td><td>1,3,0</td><td>—</td></tr><tr><td>4</td><td>3</td><td>H</td><td>1,3,0</td><td>—</td></tr><tr><td>5</td><td>5</td><td>F</td><td>1,3,5</td><td>0; next use at 9</td></tr><tr><td>6</td><td>6</td><td>F</td><td>1,3,6</td><td>5; next use at 10</td></tr><tr><td>7</td><td>3</td><td>H</td><td>1,3,6</td><td>—</td></tr><tr><td>8</td><td>1</td><td>H</td><td>1,3,6</td><td>—</td></tr><tr><td>9</td><td>0</td><td>F</td><td>0,3,6</td><td>1; no future use</td></tr><tr><td>10</td><td>5</td><td>F</td><td>5,3,6</td><td>0; no future use</td></tr><tr><td>11</td><td>2</td><td>F</td><td>2,3,6</td><td>5; no future use</td></tr><tr><td>12</td><td>4</td><td>F</td><td>4,3,6</td><td>2; no future use</td></tr>
      </tbody></table></div>
      <p><strong>Optimal = 9 faults.</strong></p>
      <div class="formula-box">FIFO = 11, LRU = 10, Optimal = 9 page faults.</div>
      <div class="revision-strip"><strong>Final answer:</strong> FIFO 11, LRU 10, Optimal 9. Optimal best; FIFO worst on this string.</div>
    `,
    keywords: ["FIFO", "LRU", "Optimal", "page faults", "practice", "reference string"],
    revision: "String 1,3,0,3,5,6,3,1,0,5,2,4; 3 frames. FIFO 11, LRU 10, Optimal 9.",
    variation: "Change frame count; verify every frame table."
  },
  {
    id: "num-memory-fit-1",
    section: "important",
    module: "I",
    topic: "Memory Allocation",
    algorithm: "First Fit, Best Fit, Worst Fit",
    guideId: "memory",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 memory-allocation practice (dataset 1: five holes, four processes; reconstructed practice list)",
    question: "Memory allocation: free holes in order 100 KB, 500 KB, 200 KB, 300 KB, 600 KB. Processes arrive as P1 = 212 KB, P2 = 417 KB, P3 = 112 KB, P4 = 626 KB. Apply First Fit, Best Fit and Worst Fit. Show the hole sizes after every allocation.",
    answer: `
      <div class="callout callout-warning"><strong>Dataset note:</strong> The exact assignment wording and initial list are not fully legible in the supplied extract. This reconstructed practice list reproduces the confirmed final-hole results and demonstrates the exam method. Use your assignment's exact numbers with the same steps.</div>
      <p><strong>Given:</strong> holes H1=100, H2=500, H3=200, H4=300, H5=600 (KB). Processes P1=212, P2=417, P3=112, P4=626. Allocation happens in arrival order; a process that does not fit any hole remains unallocated.</p>
      <div class="callout callout-info"><strong>Assumption:</strong> The assignment calls these memory areas “partitions”; this solution treats them as reusable free holes (dynamic partitioning). If they are fixed partitions, the leftover space is internal fragmentation and cannot be reused by another process.</div>
      <h4>1. First Fit</h4>
      <p>Scan holes from the beginning and take the first hole that is large enough.</p>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Chosen hole</th><th>Leftover</th><th>Holes after allocation</th></tr></thead><tbody>
        <tr><td>1</td><td>P1 = 212</td><td>500</td><td>288</td><td>100, 288, 200, 300, 600</td></tr>
        <tr><td>2</td><td>P2 = 417</td><td>600</td><td>183</td><td>100, 288, 200, 300, 183</td></tr>
        <tr><td>3</td><td>P3 = 112</td><td>288</td><td>176</td><td>100, 176, 200, 300, 183</td></tr>
        <tr><td>4</td><td>P4 = 626</td><td>none</td><td>—</td><td>100, 176, 200, 300, 183</td></tr>
      </tbody></table></div>
      <p><strong>First Fit final holes:</strong> 100, 176, 200, 300, 183 KB. <strong>P4 unallocated.</strong></p>
      <h4>2. Best Fit</h4>
      <p>Choose the smallest hole that can hold the process, leaving the smallest leftover.</p>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Chosen hole</th><th>Leftover</th><th>Holes after allocation</th></tr></thead><tbody>
        <tr><td>1</td><td>P1 = 212</td><td>300</td><td>88</td><td>100, 500, 200, 88, 600</td></tr>
        <tr><td>2</td><td>P2 = 417</td><td>500</td><td>83</td><td>100, 83, 200, 88, 600</td></tr>
        <tr><td>3</td><td>P3 = 112</td><td>200</td><td>88</td><td>100, 83, 88, 88, 600</td></tr>
        <tr><td>4</td><td>P4 = 626</td><td>none</td><td>—</td><td>100, 83, 88, 88, 600</td></tr>
      </tbody></table></div>
      <p><strong>Best Fit final holes:</strong> 100, 83, 88, 88, 600 KB. <strong>P4 unallocated.</strong></p>
      <h4>3. Worst Fit</h4>
      <p>Choose the largest hole, so the leftover stays as large as possible.</p>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Chosen hole</th><th>Leftover</th><th>Holes after allocation</th></tr></thead><tbody>
        <tr><td>1</td><td>P1 = 212</td><td>600</td><td>388</td><td>100, 500, 200, 300, 388</td></tr>
        <tr><td>2</td><td>P2 = 417</td><td>500</td><td>83</td><td>100, 83, 200, 300, 388</td></tr>
        <tr><td>3</td><td>P3 = 112</td><td>388</td><td>276</td><td>100, 83, 200, 300, 276</td></tr>
        <tr><td>4</td><td>P4 = 626</td><td>none</td><td>—</td><td>100, 83, 200, 300, 276</td></tr>
      </tbody></table></div>
      <p><strong>Worst Fit final holes:</strong> 100, 83, 200, 300, 276 KB. <strong>P4 unallocated.</strong></p>
      <div class="formula-box">Total free memory is enough for P4 (100+176+200+300+183 = 959 KB), but no single contiguous hole is ≥ 626 KB. This is <strong>external fragmentation</strong>.</div>
      <div class="revision-strip"><strong>Final answer:</strong> First Fit holes 100, 176, 200, 300, 183; Best Fit 100, 83, 88, 88, 600; Worst Fit 100, 83, 200, 300, 276. P4 is unallocated in all three.</div>
    `,
    keywords: ["First Fit", "Best Fit", "Worst Fit", "holes", "external fragmentation", "dynamic partitioning", "unallocated"],
    revision: "Holes 100,500,200,300,600; processes 212,417,112,626. First 100,176,200,300,183; Best 100,83,88,88,600; Worst 100,83,200,300,276. P4 unallocated.",
    variation: "A new process order or hole order changes every leftover; always show the hole list after each step."
  },
  {
    id: "num-memory-fit-2",
    section: "important",
    module: "I",
    topic: "Memory Allocation",
    algorithm: "First Fit, Best Fit, Worst Fit",
    guideId: "memory",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 memory-allocation practice (dataset 2: four holes, four processes; reconstructed practice list)",
    question: "Memory allocation: free holes in order 400 KB, 600 KB, 500 KB, 250 KB. Processes P1 = 350 KB, P2 = 200 KB, P3 = 450 KB, P4 = 550 KB. Apply First Fit, Best Fit and Worst Fit and state which processes are allocated.",
    answer: `
      <div class="callout callout-warning"><strong>Dataset note:</strong> The exact assignment wording and initial list are not fully legible in the supplied extract. This reconstructed practice list is consistent with the confirmed allocation pattern and demonstrates the exam method. Use your assignment's exact numbers with the same steps.</div>
      <p><strong>Given:</strong> holes 400, 600, 500, 250 (KB); processes 350, 200, 450, 550 (KB) in order.</p>
      <h4>1. First Fit</h4>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Chosen hole</th><th>Leftover</th><th>Holes after allocation</th></tr></thead><tbody>
        <tr><td>1</td><td>P1 = 350</td><td>400</td><td>50</td><td>50, 600, 500, 250</td></tr>
        <tr><td>2</td><td>P2 = 200</td><td>600</td><td>400</td><td>50, 400, 500, 250</td></tr>
        <tr><td>3</td><td>P3 = 450</td><td>500</td><td>50</td><td>50, 400, 50, 250</td></tr>
        <tr><td>4</td><td>P4 = 550</td><td>none</td><td>—</td><td>50, 400, 50, 250</td></tr>
      </tbody></table></div>
      <p><strong>First Fit:</strong> P1→400, P2→600, P3→500, P4 unallocated.</p>
      <h4>2. Best Fit</h4>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Chosen hole</th><th>Leftover</th><th>Holes after allocation</th></tr></thead><tbody>
        <tr><td>1</td><td>P1 = 350</td><td>400</td><td>50</td><td>50, 600, 500, 250</td></tr>
        <tr><td>2</td><td>P2 = 200</td><td>250</td><td>50</td><td>50, 600, 500, 50</td></tr>
        <tr><td>3</td><td>P3 = 450</td><td>500</td><td>50</td><td>50, 600, 50, 50</td></tr>
        <tr><td>4</td><td>P4 = 550</td><td>600</td><td>50</td><td>50, 50, 50, 50</td></tr>
      </tbody></table></div>
      <p><strong>Best Fit:</strong> P1→400, P2→250, P3→500, P4→600. All processes allocated.</p>
      <h4>3. Worst Fit</h4>
      <div class="table-wrap"><table><thead><tr><th>Step</th><th>Process</th><th>Chosen hole</th><th>Leftover</th><th>Holes after allocation</th></tr></thead><tbody>
        <tr><td>1</td><td>P1 = 350</td><td>600</td><td>250</td><td>400, 250, 500, 250</td></tr>
        <tr><td>2</td><td>P2 = 200</td><td>500</td><td>300</td><td>400, 250, 300, 250</td></tr>
        <tr><td>3</td><td>P3 = 450</td><td>none</td><td>—</td><td>400, 250, 300, 250</td></tr>
        <tr><td>4</td><td>P4 = 550</td><td>none</td><td>—</td><td>400, 250, 300, 250</td></tr>
      </tbody></table></div>
      <p><strong>Worst Fit:</strong> P1→600, P2→500, P3 and P4 unallocated.</p>
      <div class="formula-box">Best Fit is the only method here that allocates all four processes. First Fit leaves P4 unallocated; Worst Fit leaves P3 and P4 unallocated.</div>
      <div class="revision-strip"><strong>Final answer:</strong> First Fit P1→400, P2→600, P3→500, P4 unallocated. Best Fit P1→400, P2→250, P3→500, P4→600. Worst Fit P1→600, P2→500, P3/P4 unallocated.</div>
    `,
    keywords: ["First Fit", "Best Fit", "Worst Fit", "holes", "allocation", "memory partitioning"],
    revision: "Holes 400,600,500,250; processes 350,200,450,550. First P4 unallocated; Best all allocated (400,250,500,600); Worst P3/P4 unallocated.",
    variation: "Show the hole list after each step; a different order can change which process is left out."
  },
  {
    id: "num-paging-bits-2024",
    section: "pyq",
    module: "I",
    topic: "Paging",
    algorithm: "Address Bits",
    guideId: "paging",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["B"],
    sourceDetail: "End-Term 2024-25 Q1 (paging address-bit numerical)",
    question: "A logical address space has 256 pages and page size is 4 KB. It is mapped onto physical memory with 64 frames. Calculate the number of bits in the logical address and the physical address.",
    answer: `
      <p><strong>Given:</strong> pages = 256 = 2<sup>8</sup>; page size = 4 KB = 2<sup>12</sup> bytes; frames = 64 = 2<sup>6</sup>.</p>
      <h4>Logical address</h4>
      <div class="formula-box">Page-number bits = log<sub>2</sub>(256) = <strong>8 bits</strong><br>Offset bits = log<sub>2</sub>(4096) = <strong>12 bits</strong><br>Logical address bits = 8 + 12 = <strong>20 bits</strong></div>
      <h4>Physical address</h4>
      <div class="formula-box">Frame-number bits = log<sub>2</sub>(64) = <strong>6 bits</strong><br>Offset bits = <strong>12 bits</strong> (same page/frame size)<br>Physical address bits = 6 + 12 = <strong>18 bits</strong></div>
      <h4>Interpretation</h4>
      <p>Logical addresses range from 0 to 2<sup>20</sup>−1 (about 1 MB). Physical addresses range from 0 to 2<sup>18</sup>−1 (256 KB). The page offset stays 12 bits wide in both addresses; only the page number is translated to a frame number.</p>
      <div class="table-wrap"><table><thead><tr><th>Address</th><th>High bits</th><th>Low bits</th><th>Total</th></tr></thead><tbody>
        <tr><td>Logical</td><td>8-bit page number</td><td>12-bit offset</td><td>20 bits</td></tr>
        <tr><td>Physical</td><td>6-bit frame number</td><td>12-bit offset</td><td>18 bits</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Final answer:</strong> Logical address = 20 bits; physical address = 18 bits. Offset = 12 bits in both.</div>
    `,
    keywords: ["paging", "logical address bits", "physical address bits", "page number", "frame number", "offset", "4 KB"],
    revision: "256 pages → 8 page bits; 4 KB → 12 offset bits; 64 frames → 6 frame bits. Logical 20, physical 18.",
    variation: "If page size changes, offset bits change; recalculate both addresses with the same offset width."
  },
  {
    id: "num-frames-2025",
    section: "pyq",
    module: "I",
    topic: "Paging",
    algorithm: "Frame Count",
    guideId: "paging",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["D"],
    sourceDetail: "End-Term 2025-26 paging numerical (frame count)",
    question: "A system has 2 GB physical memory and a page/frame size of 4 KB. Calculate the number of frames in physical memory.",
    answer: `
      <p><strong>Given:</strong> physical memory = 2 GB; frame size = 4 KB.</p>
      <h4>Convert to bytes</h4>
      <div class="formula-box">2 GB = 2 × 2<sup>30</sup> bytes = 2<sup>31</sup> bytes<br>4 KB = 4 × 2<sup>10</sup> bytes = 2<sup>12</sup> bytes</div>
      <h4>Number of frames</h4>
      <div class="formula-box">Frames = physical memory ÷ frame size = 2<sup>31</sup> ÷ 2<sup>12</sup> = 2<sup>19</sup> = <strong>524,288 frames</strong></div>
      <p><strong>Check:</strong> 524,288 × 4096 bytes = 2,147,483,648 bytes = 2 GiB. This is exactly 2 GB in binary units.</p>
      <div class="callout callout-info"><strong>Unit note:</strong> RAM sizes are usually powers of two. 2 GB here means 2 GiB = 2<sup>31</sup> bytes. If your question uses decimal GB (10<sup>9</sup>), the frame count changes; the question's convention must be stated.</div>
      <div class="revision-strip"><strong>Final answer:</strong> 2<sup>31</sup> ÷ 2<sup>12</sup> = 2<sup>19</sup> = 524,288 frames.</div>
    `,
    keywords: ["frames", "physical memory", "page size", "4 KB", "2 GB", "powers of two"],
    revision: "2 GB = 2^31 B; 4 KB = 2^12 B; frames = 2^19 = 524,288.",
    variation: "May give 64 MB or 1 GB; divide by frame size after converting both to bytes."
  },
  {
    id: "num-address-bits-assignment",
    section: "important",
    module: "I",
    topic: "Paging",
    algorithm: "Address Bits",
    guideId: "paging",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 paging question (8 pages of 1024 bytes, 32 frames)",
    question: "A logical address space consists of 8 pages of 1024 bytes each and is mapped onto 32 frames of physical memory. How many bits are required for the logical address and the physical address?",
    answer: `
      <p><strong>Given:</strong> pages = 8 = 2<sup>3</sup>; page size = 1024 bytes = 2<sup>10</sup>; frames = 32 = 2<sup>5</sup>.</p>
      <div class="formula-box">Logical bits = log<sub>2</sub>(8) + log<sub>2</sub>(1024) = 3 + 10 = <strong>13 bits</strong><br>Physical bits = log<sub>2</sub>(32) + log<sub>2</sub>(1024) = 5 + 10 = <strong>15 bits</strong></div>
      <p><strong>Logical address space size</strong> = 8 × 1024 = 8192 bytes = 2<sup>13</sup> bytes, so 13 bits are enough. <strong>Physical memory size</strong> = 32 × 1024 = 32,768 bytes = 2<sup>15</sup> bytes, so 15 bits are enough.</p>
      <div class="table-wrap"><table><thead><tr><th>Address</th><th>Page/frame bits</th><th>Offset bits</th><th>Total bits</th></tr></thead><tbody>
        <tr><td>Logical</td><td>3 (8 pages)</td><td>10</td><td>13</td></tr>
        <tr><td>Physical</td><td>5 (32 frames)</td><td>10</td><td>15</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Final answer:</strong> Logical address = 13 bits; physical address = 15 bits.</div>
    `,
    keywords: ["logical address bits", "physical address bits", "pages", "frames", "1024 bytes", "offset"],
    revision: "8 pages → 3 bits; 1024 B → 10 offset bits; 32 frames → 5 bits. Logical 13, physical 15.",
    variation: "May ask only logical bits, or change pages/frames to other powers of two."
  },
  {
    id: "num-page-count-assignment",
    section: "important",
    module: "I",
    topic: "Paging",
    algorithm: "Page Count",
    guideId: "paging",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 paging question (logical address space and page size)",
    question: "A logical address space is 8 pages of 1024 bytes each. Calculate the total size of the logical address space and the number of pages. If physical memory has 32 frames, calculate the total physical memory size.",
    answer: `
      <p><strong>Given:</strong> number of pages = 8; page size = 1024 bytes; frames = 32.</p>
      <h4>Logical address space</h4>
      <div class="formula-box">Logical address space = pages × page size = 8 × 1024 = <strong>8192 bytes</strong> = 8 KB</div>
      <p><strong>Number of pages is already given as 8.</strong> If instead the total logical size were given, you would compute pages = logical size ÷ page size.</p>
      <h4>Physical memory</h4>
      <div class="formula-box">Physical memory = frames × frame size = 32 × 1024 = <strong>32,768 bytes</strong> = 32 KB</div>
      <div class="table-wrap"><table><thead><tr><th>Quantity</th><th>Formula</th><th>Value</th></tr></thead><tbody>
        <tr><td>Page size</td><td>Given</td><td>1024 B = 1 KB</td></tr>
        <tr><td>Number of pages</td><td>Given</td><td>8</td></tr>
        <tr><td>Logical space</td><td>8 × 1024</td><td>8192 B = 8 KB</td></tr>
        <tr><td>Number of frames</td><td>Given</td><td>32</td></tr>
        <tr><td>Physical memory</td><td>32 × 1024</td><td>32,768 B = 32 KB</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Final answer:</strong> 8 pages; logical space 8192 bytes (8 KB); physical memory 32,768 bytes (32 KB).</div>
    `,
    keywords: ["page count", "logical address space", "physical memory", "frames", "page size", "8192 bytes"],
    revision: "8 pages × 1024 B = 8192 B logical; 32 frames × 1024 B = 32,768 B physical.",
    variation: "May give total logical size and ask for page count; divide by page size."
  },
  {
    id: "num-page-size-assignment",
    section: "important",
    module: "I",
    topic: "Paging",
    algorithm: "Page Size",
    guideId: "paging",
    priority: 3,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 paging question (page size from address bits)",
    question: "A paging system uses a 10-bit page offset. What is the page size? If the logical address is 13 bits, how many pages are in the logical address space?",
    answer: `
      <p><strong>Given:</strong> offset = 10 bits; logical address = 13 bits.</p>
      <h4>Page size</h4>
      <div class="formula-box">Page size = 2<sup>offset bits</sup> = 2<sup>10</sup> = <strong>1024 bytes = 1 KB</strong></div>
      <h4>Number of pages</h4>
      <div class="formula-box">Page-number bits = logical bits − offset bits = 13 − 10 = 3 bits<br>Pages = 2<sup>3</sup> = <strong>8 pages</strong></div>
      <p><strong>Check:</strong> 8 pages × 1024 bytes = 8192 bytes = 2<sup>13</sup> bytes, which matches the 13-bit logical address.</p>
      <div class="table-wrap"><table><thead><tr><th>Field</th><th>Bits</th><th>Values</th></tr></thead><tbody>
        <tr><td>Page number</td><td>3</td><td>0–7 (8 pages)</td></tr>
        <tr><td>Offset</td><td>10</td><td>0–1023 (1024 bytes)</td></tr>
        <tr><td>Logical address</td><td>13</td><td>0–8191</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Final answer:</strong> Page size = 1024 bytes (1 KB); number of pages = 8.</div>
    `,
    keywords: ["page size", "offset bits", "page number bits", "logical address", "1024 bytes", "8 pages"],
    revision: "10-bit offset → 2^10 = 1024 B page. 13-bit logical → 3 page bits → 8 pages.",
    variation: "May give page size and ask for offset bits: offset = log2(page size)."
  },
  {
    id: "num-translation-assignment",
    section: "important",
    module: "I",
    topic: "Paging",
    algorithm: "Address Translation",
    guideId: "paging",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q16 (logical address 1025; page table not supplied)",
    question: "A paging system has page size 1024 bytes. Translate logical address 1025 into page number and offset. Can the physical address be determined from the given information? Explain.",
    answer: `
      <p><strong>Given:</strong> logical address = 1025; page size = 1024 bytes.</p>
      <h4>Step 1: Page number and offset</h4>
      <div class="formula-box">Page number = floor(1025 ÷ 1024) = <strong>1</strong><br>Offset = 1025 mod 1024 = <strong>1</strong></div>
      <p>So logical address 1025 refers to <strong>page 1, offset 1</strong>.</p>
      <h4>Step 2: Physical address</h4>
      <p>Physical address = frame number × page size + offset. The frame number comes from the page table. <strong>The supplied question does not give the page table, so the physical address cannot be uniquely determined.</strong> Many different physical addresses are possible depending on the mapping.</p>
      <div class="callout callout-warning"><strong>Important:</strong> Do not invent a frame number in the exam. State that the page table is required. If the question gives a mapping, use it; otherwise the answer stops at page 1, offset 1.</div>
      <h4>Illustration with a hypothetical mapping</h4>
      <p>Suppose (clearly labelled as an assumption) page 1 maps to frame 5. Then:</p>
      <div class="formula-box">Physical address = 5 × 1024 + 1 = 5120 + 1 = <strong>5121</strong></div>
      <p>If page 1 maps to frame 9 instead, the physical address would be 9 × 1024 + 1 = 9217. This shows why the page table is necessary.</p>
      <div class="revision-strip"><strong>Final answer:</strong> Page = 1, offset = 1. Physical address cannot be determined without the page table; with hypothetical frame 5 it would be 5121.</div>
    `,
    keywords: ["logical address", "page number", "offset", "page table", "frame number", "physical address", "1025"],
    revision: "1025 ÷ 1024 → page 1, offset 1. Physical needs page table; hypothetical frame 5 gives 5121.",
    variation: "If a page table is supplied, look up page 1's frame and compute frame × 1024 + 1."
  },
  {
    id: "num-page-table-size-assignment",
    section: "important",
    module: "I",
    topic: "Paging",
    algorithm: "Page Table Size",
    guideId: "paging",
    priority: 3,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 paging question (page-table size)",
    question: "A system has 8 pages and each page-table entry is 2 bytes. Calculate the page-table size. What would it be if each entry were 4 bytes?",
    answer: `
      <p><strong>Given:</strong> number of pages = 8; one page-table entry per page.</p>
      <h4>Page-table size</h4>
      <div class="formula-box">Page-table size = number of entries × entry size</div>
      <p><strong>Case 1: 2-byte entries</strong></p>
      <div class="formula-box">8 × 2 = <strong>16 bytes</strong></div>
      <p><strong>Case 2: 4-byte entries</strong></p>
      <div class="formula-box">8 × 4 = <strong>32 bytes</strong></div>
      <div class="table-wrap"><table><thead><tr><th>Entry size</th><th>Entries</th><th>Page-table size</th></tr></thead><tbody>
        <tr><td>2 bytes</td><td>8</td><td>16 bytes</td></tr>
        <tr><td>4 bytes</td><td>8</td><td>32 bytes</td></tr>
      </tbody></table></div>
      <p><strong>Why entries matter:</strong> Each entry must store a frame number plus control bits (valid, dirty, protection). A larger physical address space needs more frame bits, so the entry size may grow. The question must state the entry size; if it does not, show the formula and both common cases.</p>
      <div class="revision-strip"><strong>Final answer:</strong> 8 entries × 2 B = 16 bytes; with 4-byte entries = 32 bytes.</div>
    `,
    keywords: ["page table size", "page table entry", "PTE", "number of pages", "frame number", "bytes"],
    revision: "Page table = entries × PTE size. 8 × 2 = 16 B; 8 × 4 = 32 B.",
    variation: "May give a 32-bit logical address and 4 KB pages: entries = 2^20; multiply by PTE size."
  },
  {
    id: "num-page-offset-assignment",
    section: "important",
    module: "I",
    topic: "Paging",
    algorithm: "Page and Offset",
    guideId: "paging",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 paging question (page number and offset for five addresses)",
    question: "Page size is 1024 bytes. For each logical address, find the page number and offset: (a) 2375, (b) 19366, (c) 30000, (d) 256, (e) 16385.",
    answer: `
      <p><strong>Rule:</strong> page number = floor(address ÷ 1024); offset = address mod 1024.</p>
      <div class="table-wrap"><table><thead><tr><th>Address</th><th>Division</th><th>Page number</th><th>Offset</th><th>Check: page×1024 + offset</th></tr></thead><tbody>
        <tr><td>2375</td><td>2375 ÷ 1024 = 2 remainder 327</td><td><strong>2</strong></td><td><strong>327</strong></td><td>2×1024+327 = 2375 ✓</td></tr>
        <tr><td>19366</td><td>19366 ÷ 1024 = 18 remainder 934</td><td><strong>18</strong></td><td><strong>934</strong></td><td>18×1024+934 = 19366 ✓</td></tr>
        <tr><td>30000</td><td>30000 ÷ 1024 = 29 remainder 304</td><td><strong>29</strong></td><td><strong>304</strong></td><td>29×1024+304 = 30000 ✓</td></tr>
        <tr><td>256</td><td>256 ÷ 1024 = 0 remainder 256</td><td><strong>0</strong></td><td><strong>256</strong></td><td>0×1024+256 = 256 ✓</td></tr>
        <tr><td>16385</td><td>16385 ÷ 1024 = 16 remainder 1</td><td><strong>16</strong></td><td><strong>1</strong></td><td>16×1024+1 = 16385 ✓</td></tr>
      </tbody></table></div>
      <p><strong>Interpretation:</strong> offset is the position inside the page and does not change during translation. Only the page number is replaced by a frame number. Address 256 lies in page 0; address 16385 is the first byte of page 16.</p>
      <div class="revision-strip"><strong>Final answer:</strong> (2,327), (18,934), (29,304), (0,256), (16,1).</div>
    `,
    keywords: ["page number", "offset", "logical address", "page size", "1024 bytes", "division"],
    revision: "Divide by 1024: 2375→(2,327); 19366→(18,934); 30000→(29,304); 256→(0,256); 16385→(16,1).",
    variation: "A different page size changes the divisor; always verify page×size + offset."
  }
,
{
    id: "num-segmentation-assignment",
    section: "important",
    module: "I",
    topic: "Segmentation",
    algorithm: "Base-and-Limit Translation",
    guideId: "segmentation",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 segmentation numerical (five segments, five logical addresses)",
    question: "A segment table has: segment 0 base 219 limit 600; segment 1 base 2300 limit 14; segment 2 base 90 limit 100; segment 3 base 1327 limit 580; segment 4 base 1952 limit 96. Find the physical address for (0,430), (1,10), (2,500), (3,400) and (4,112). State which references are invalid.",
    answer: `
      <p><strong>Given:</strong> each logical address is (segment number, offset). The segment table supplies the base and limit. The hardware first checks <code>offset &lt; limit</code>; only then does it compute <strong>physical address = base + offset</strong>.</p>
      <div class="formula-box">Valid if 0 ≤ offset &lt; limit<br>Physical address = base + offset<br>Offset = limit → invalid (trap)</div>
      <div class="table-wrap"><table><thead><tr><th>Logical address</th><th>Base</th><th>Limit</th><th>Offset check</th><th>Physical address</th></tr></thead><tbody>
        <tr><td>(0, 430)</td><td>219</td><td>600</td><td>430 &lt; 600 → valid</td><td>219 + 430 = <strong>649</strong></td></tr>
        <tr><td>(1, 10)</td><td>2300</td><td>14</td><td>10 &lt; 14 → valid</td><td>2300 + 10 = <strong>2310</strong></td></tr>
        <tr><td>(2, 500)</td><td>90</td><td>100</td><td>500 ≥ 100 → invalid</td><td><strong>Trap / invalid address</strong></td></tr>
        <tr><td>(3, 400)</td><td>1327</td><td>580</td><td>400 &lt; 580 → valid</td><td>1327 + 400 = <strong>1727</strong></td></tr>
        <tr><td>(4, 112)</td><td>1952</td><td>96</td><td>112 ≥ 96 → invalid</td><td><strong>Trap / invalid address</strong></td></tr>
      </tbody></table></div>
      <h4>Step-by-step reasoning</h4>
      <ol>
        <li>Segment 0: offset 430 is inside the 600-byte segment, so physical = 219 + 430 = 649.</li>
        <li>Segment 1: offset 10 is inside the 14-byte segment, so physical = 2300 + 10 = 2310.</li>
        <li>Segment 2: offset 500 is far beyond the 100-byte limit, so the MMU raises a trap. No physical address is formed.</li>
        <li>Segment 3: offset 400 is inside the 580-byte segment, so physical = 1327 + 400 = 1727.</li>
        <li>Segment 4: offset 112 exceeds the 96-byte limit, so it is invalid.</li>
      </ol>
      <div class="callout callout-warning"><strong>Boundary rule:</strong> Offset equal to the limit is invalid because valid offsets are 0 to limit−1. Always use <code>offset &lt; limit</code>, not ≤.</div>
      <div class="revision-strip"><strong>Final answer:</strong> (0,430) → 649; (1,10) → 2310; (2,500) → invalid; (3,400) → 1727; (4,112) → invalid.</div>
    `,
    keywords: ["segmentation", "segment table", "base", "limit", "offset", "physical address", "trap", "valid address", "invalid address"],
    revision: "(0,430)=649; (1,10)=2310; (2,500)=invalid; (3,400)=1727; (4,112)=invalid. Check offset < limit first.",
    variation: "A new segment table changes every base/limit; the method stays check-then-add. Offset equal to limit is invalid."
  },
  {
    id: "num-disk-capacity-2024",
    section: "pyq",
    module: "II",
    topic: "Disk Capacity",
    algorithm: "Disk Capacity Formula",
    guideId: "other",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["B"],
    sourceDetail: "End-Term 2024-25 disk-capacity numerical (8 platters, 4 surfaces/platter, 5000 tracks/surface, 300 sectors/track, 512 bytes/sector)",
    question: "A hard disk has 8 platters, 4 recording surfaces per platter, 5000 tracks per surface, 300 sectors per track and 512 bytes per sector. Calculate the total capacity in bytes, in decimal GB and in GiB.",
    answer: `
      <p><strong>Given:</strong> platters = 8; surfaces per platter = 4; tracks per surface = 5000; sectors per track = 300; bytes per sector = 512.</p>
      <div class="formula-box">Surfaces = platters × surfaces per platter = 8 × 4 = <strong>32</strong><br>Tracks = surfaces × tracks per surface = 32 × 5000 = <strong>160,000</strong><br>Sectors = tracks × sectors per track = 160,000 × 300 = <strong>48,000,000</strong><br>Capacity = sectors × bytes per sector = 48,000,000 × 512 = <strong>24,576,000,000 bytes</strong></div>
      <h4>Unit conversion</h4>
      <div class="table-wrap"><table><thead><tr><th>Unit</th><th>Conversion</th><th>Capacity</th></tr></thead><tbody>
        <tr><td>Bytes</td><td>Given</td><td>24,576,000,000 B</td></tr>
        <tr><td>Decimal GB (10<sup>9</sup> B)</td><td>24,576,000,000 ÷ 1,000,000,000</td><td><strong>24.576 GB</strong></td></tr>
        <tr><td>Binary GiB (2<sup>30</sup> B)</td><td>24,576,000,000 ÷ 1,073,741,824</td><td><strong>22.88818359375 GiB ≈ 22.89 GiB</strong></td></tr>
      </tbody></table></div>
      <p><strong>Check:</strong> 32 × 5000 × 300 × 512 = 24,576,000,000. The binary answer is smaller because 1 GiB = 1,073,741,824 bytes, which is larger than 1 decimal GB.</p>
      <div class="callout callout-warning"><strong>Source convention:</strong> The question says 4 surfaces per platter; the calculation uses 4 exactly as given. Real drives commonly have 2 surfaces per platter. If your paper uses 2, the capacity becomes half: 12,288,000,000 bytes = 12.288 GB ≈ 11.44 GiB. Do not silently change the source value.</div>
      <div class="revision-strip"><strong>Final answer:</strong> 24,576,000,000 bytes = 24.576 GB = 22.89 GiB (approximately).</div>
    `,
    keywords: ["disk capacity", "platter", "surface", "track", "sector", "bytes per sector", "decimal GB", "GiB", "unit conversion"],
    revision: "32 surfaces × 5000 tracks × 300 sectors × 512 B = 24,576,000,000 B = 24.576 GB = 22.89 GiB.",
    variation: "Change the number of platters/surfaces/tracks/sectors; multiply every level and convert bytes to GB (10^9) and GiB (2^30)."
  },
  {
    id: "num-disk-fcfs-sstf-2025",
    section: "pyq",
    module: "II",
    topic: "Disk Scheduling",
    algorithm: "FCFS and SSTF",
    guideId: "disk",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["D"],
    sourceDetail: "End-Term 2025-26 disk-scheduling numerical (queue 98, 183, 37, 122, 14, 124, 65, 67; head 53; cylinders 0–199)",
    question: "A disk has cylinders 0–199. The request queue is 98, 183, 37, 122, 14, 124, 65, 67 and the head is currently at cylinder 53. Calculate the total head movement for FCFS and SSTF. Also verify SCAN with the head first moving toward 0.",
    answer: `
      <p><strong>Rule:</strong> total head movement = sum of |current cylinder − next serviced cylinder|. Show the service sequence first, then the individual distances.</p>
      <h4>1. FCFS (queue order)</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Step</th><th>From → To</th><th>Movement</th><th>Running total</th></tr></thead><tbody>
        <tr><td>1</td><td>53 → 98</td><td>45</td><td>45</td></tr>
        <tr><td>2</td><td>98 → 183</td><td>85</td><td>130</td></tr>
        <tr><td>3</td><td>183 → 37</td><td>146</td><td>276</td></tr>
        <tr><td>4</td><td>37 → 122</td><td>85</td><td>361</td></tr>
        <tr><td>5</td><td>122 → 14</td><td>108</td><td>469</td></tr>
        <tr><td>6</td><td>14 → 124</td><td>110</td><td>579</td></tr>
        <tr><td>7</td><td>124 → 65</td><td>59</td><td>638</td></tr>
        <tr><td>8</td><td>65 → 67</td><td>2</td><td><strong>640</strong></td></tr>
      </tbody></table></div>
      <p><strong>FCFS total = 640 cylinders.</strong> Sequence: 53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67.</p>
      <h4>2. SSTF (nearest request first)</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Step</th><th>From → To</th><th>Movement</th><th>Running total</th></tr></thead><tbody>
        <tr><td>1</td><td>53 → 65</td><td>12</td><td>12</td></tr>
        <tr><td>2</td><td>65 → 67</td><td>2</td><td>14</td></tr>
        <tr><td>3</td><td>67 → 37</td><td>30</td><td>44</td></tr>
        <tr><td>4</td><td>37 → 14</td><td>23</td><td>67</td></tr>
        <tr><td>5</td><td>14 → 98</td><td>84</td><td>151</td></tr>
        <tr><td>6</td><td>98 → 122</td><td>24</td><td>175</td></tr>
        <tr><td>7</td><td>122 → 124</td><td>2</td><td>177</td></tr>
        <tr><td>8</td><td>124 → 183</td><td>59</td><td><strong>236</strong></td></tr>
      </tbody></table></div>
      <p><strong>SSTF total = 236 cylinders.</strong> Sequence: 53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183. SSTF improves movement but can starve far-away requests.</p>
      <h4>3. SCAN toward 0 (verification)</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>From → To</th><th>Movement</th><th>Running total</th></tr></thead><tbody>
        <tr><td>53 → 37</td><td>16</td><td>16</td></tr>
        <tr><td>37 → 14</td><td>23</td><td>39</td></tr>
        <tr><td>14 → 0</td><td>14</td><td>53</td></tr>
        <tr><td>0 → 65</td><td>65</td><td>118</td></tr>
        <tr><td>65 → 67</td><td>2</td><td>120</td></tr>
        <tr><td>67 → 98</td><td>31</td><td>151</td></tr>
        <tr><td>98 → 122</td><td>24</td><td>175</td></tr>
        <tr><td>122 → 124</td><td>2</td><td>177</td></tr>
        <tr><td>124 → 183</td><td>59</td><td><strong>236</strong></td></tr>
      </tbody></table></div>
      <p><strong>SCAN toward 0 = 236 cylinders.</strong> If SCAN first moves toward 199 instead, the total is 331 (53→65→67→98→122→124→183→199, then back to 14).</p>
      <div class="revision-strip"><strong>Final answer:</strong> FCFS = 640; SSTF = 236; SCAN toward 0 = 236. Always state the direction for SCAN.</div>
    `,
    keywords: ["FCFS", "SSTF", "SCAN", "head movement", "seek", "starvation", "service sequence", "disk scheduling"],
    revision: "Queue 98,183,37,122,14,124,65,67; head 53. FCFS 640; SSTF 236; SCAN toward 0 236.",
    variation: "New queue or head changes the sequence; show every absolute difference and state the direction for SCAN."
  },
  {
    id: "num-disk-scan-2024",
    section: "pyq",
    module: "II",
    topic: "Disk Scheduling",
    algorithm: "SCAN, C-SCAN, C-LOOK",
    guideId: "disk",
    priority: 1,
    type: "numerical",
    marks: null,
    sources: ["B"],
    sourceDetail: "End-Term 2024-25 Q11 (SCAN/C-SCAN/C-LOOK; direction unspecified; confirmed totals: toward 0 = 123/175/119, toward 99 = 146/185/129)",
    question: "A disk has cylinders 0–99 and the head is at 50. The request queue is 2, 15, 25, 30, 37, 73. Calculate SCAN, C-SCAN and C-LOOK total head movement when the head first moves toward 0 and when it first moves toward 99. Count the C-SCAN return jump. (The supplied extract confirms the six totals; this queue is reconstructed to reproduce them.)",
    answer: `
      <div class="callout callout-warning"><strong>Source note:</strong> The supplied Source B extract confirms the totals 123, 175, 119 and 146, 185, 129, but the request list is not fully legible. The queue 2, 15, 25, 30, 37, 73 is a reconstructed practice queue that reproduces every confirmed total. Use your paper's exact queue with the same method.</div>
      <p><strong>Given:</strong> cylinders 0–99, head 50, requests 2, 15, 25, 30, 37, 73. SCAN and C-SCAN travel to the disk boundary; C-LOOK stops at the last request.</p>
      <h4>1. Initial direction toward 0</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Algorithm</th><th>Service sequence</th><th>Movement calculation</th><th>Total</th></tr></thead><tbody>
        <tr><td>SCAN</td><td>37, 30, 25, 15, 2, 0, then reverse: 73</td><td>13 + 7 + 5 + 10 + 13 + 2 + 73</td><td><strong>123</strong></td></tr>
        <tr><td>C-SCAN</td><td>37, 30, 25, 15, 2, 0; jump to 99; then 73</td><td>50 (to 0) + 99 (jump) + 26 (99→73)</td><td><strong>175</strong></td></tr>
        <tr><td>C-LOOK</td><td>37, 30, 25, 15, 2; jump to 73</td><td>48 (50→2) + 71 (2→73) + 0</td><td><strong>119</strong></td></tr>
      </tbody></table></div>
      <h4>2. Initial direction toward 99</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Algorithm</th><th>Service sequence</th><th>Movement calculation</th><th>Total</th></tr></thead><tbody>
        <tr><td>SCAN</td><td>73, 99, then reverse: 37, 30, 25, 15, 2</td><td>23 + 26 + 97</td><td><strong>146</strong></td></tr>
        <tr><td>C-SCAN</td><td>73, 99; jump to 0; then 2, 15, 25, 30, 37</td><td>49 (to 99) + 99 (jump) + 37 (0→37)</td><td><strong>185</strong></td></tr>
        <tr><td>C-LOOK</td><td>73; jump to 2; then 15, 25, 30, 37</td><td>23 (50→73) + 71 (73→2) + 35 (2→37)</td><td><strong>129</strong></td></tr>
      </tbody></table></div>
      <h4>3. Why the totals differ</h4>
      <ul>
        <li><strong>SCAN</strong> goes to the boundary (0 or 99) even when no request is there, then reverses.</li>
        <li><strong>C-SCAN</strong> also goes to the boundary, then jumps to the opposite end. The jump is counted as head movement in the standard exam convention: 99 cylinders here.</li>
        <li><strong>C-LOOK</strong> avoids the empty boundary travel; it jumps from the last request (2 or 73) to the farthest pending request.</li>
      </ul>
      <div class="callout callout-info"><strong>Jump convention:</strong> If your teacher excludes the return jump, subtract 99 from the C-SCAN totals: 175 − 99 = 76 and 185 − 99 = 86. State the convention clearly in the exam.</div>
      <div class="revision-strip"><strong>Final answer:</strong> Toward 0: SCAN 123, C-SCAN 175, C-LOOK 119. Toward 99: SCAN 146, C-SCAN 185, C-LOOK 129. C-SCAN totals include the 99-cylinder return jump.</div>
    `,
    keywords: ["SCAN", "C-SCAN", "C-LOOK", "head movement", "disk boundary", "return jump", "direction", "cylinder", "LOOK"],
    revision: "Toward 0: SCAN 123, C-SCAN 175, C-LOOK 119. Toward 99: SCAN 146, C-SCAN 185, C-LOOK 129. Jump = 99.",
    variation: "If direction is not specified, solve both directions. If the return jump is excluded, subtract 99 from C-SCAN totals."
  },
  {
    id: "num-disk-scan-cscan-assignment",
    section: "important",
    module: "II",
    topic: "Disk Scheduling",
    algorithm: "SCAN and C-SCAN",
    guideId: "disk",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 disk-scheduling numerical (head 100; confirmed SCAN 287 and C-SCAN 366; request list reconstructed to match)",
    question: "A disk has cylinders 0–199 and the head is at 100. The request queue is 11, 25, 40, 68, 132, 150, 187. Calculate SCAN and C-SCAN total head movement. Count the C-SCAN return jump. (The assignment confirms SCAN = 287 and C-SCAN = 366; this queue is reconstructed to match those totals.)",
    answer: `
      <div class="callout callout-warning"><strong>Source note:</strong> The assignment confirms the totals SCAN = 287 and C-SCAN = 366. The exact request list is not fully legible in the supplied extract, so the queue 11, 25, 40, 68, 132, 150, 187 is a reconstructed practice queue that reproduces both totals. The method is the exam answer.</div>
      <p><strong>Given:</strong> cylinders 0–199, head 100, requests 11, 25, 40, 68, 132, 150, 187. SCAN travels to a boundary and reverses; C-SCAN travels to a boundary, jumps to the other end and continues in the same direction.</p>
      <h4>1. SCAN</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Initial direction</th><th>Service sequence</th><th>Movement calculation</th><th>Total</th></tr></thead><tbody>
        <tr><td>Toward 0</td><td>68, 40, 25, 11, 0, then reverse: 132, 150, 187</td><td>32 + 28 + 15 + 14 + 11 + 187</td><td><strong>287</strong></td></tr>
        <tr><td>Toward 199</td><td>132, 150, 187, 199, then reverse: 68, 40, 25, 11</td><td>32 + 18 + 37 + 12 + 188</td><td><strong>287</strong></td></tr>
      </tbody></table></div>
      <p><strong>SCAN = 287 cylinders in either direction</strong> for this queue. The boundary travel and the reverse sweep happen to balance.</p>
      <h4>2. C-SCAN</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Initial direction</th><th>Service sequence</th><th>Movement calculation</th><th>Total</th></tr></thead><tbody>
        <tr><td>Toward 0</td><td>68, 40, 25, 11, 0; jump to 199; then 187, 150, 132</td><td>100 (to 0) + 199 (jump) + 67 (199→132)</td><td><strong>366</strong></td></tr>
        <tr><td>Toward 199</td><td>132, 150, 187, 199; jump to 0; then 11, 25, 40, 68</td><td>99 (to 199) + 199 (jump) + 68 (0→68)</td><td><strong>366</strong></td></tr>
      </tbody></table></div>
      <p><strong>C-SCAN = 366 cylinders in either direction</strong> with the return jump counted. If your class excludes the jump, subtract 199: 366 − 199 = <strong>167</strong>.</p>
      <div class="callout callout-info"><strong>Exam tip:</strong> Write the direction, the boundary, the jump and the final service order explicitly. Most marks are lost in the jump convention, not in the arithmetic.</div>
      <div class="revision-strip"><strong>Final answer:</strong> SCAN = 287; C-SCAN = 366 (return jump counted). Without the jump, C-SCAN = 167.</div>
    `,
    keywords: ["SCAN", "C-SCAN", "head movement", "cylinder 0–199", "return jump", "direction", "disk scheduling", "head 100"],
    revision: "Head 100, cylinders 0–199: SCAN 287; C-SCAN 366 with jump (167 without jump). Both directions give the same totals for this queue.",
    variation: "A new queue or disk span changes the totals. Always count boundary travel and state whether the C-SCAN jump is included."
  },
  {
    id: "num-look-clook-predicted",
    section: "predicted",
    module: "II",
    topic: "Disk Scheduling",
    algorithm: "LOOK and C-LOOK",
    guideId: "disk",
    priority: 2,
    type: "numerical",
    marks: null,
    sources: [],
    sourceDetail: "Prediction: LOOK/C-LOOK practice using the classic 0–199 queue",
    question: "PREDICTED: A disk has cylinders 0–199 and the head is at 53. The queue is 98, 183, 37, 122, 14, 124, 65, 67. Calculate LOOK and C-LOOK total head movement for initial direction toward 0 and toward 199. Count the C-LOOK jump.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Ye actual PYQ nahi hai; same syllabus algorithms par naya practice set hai.</div>
      <p><strong>Given:</strong> cylinders 0–199, head 53, requests 98, 183, 37, 122, 14, 124, 65, 67. LOOK reverses at the last request; C-LOOK jumps from the last request to the farthest pending request.</p>
      <h4>1. LOOK</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Initial direction</th><th>Service sequence</th><th>Movement calculation</th><th>Total</th></tr></thead><tbody>
        <tr><td>Toward 0</td><td>37, 14, then reverse: 65, 67, 98, 122, 124, 183</td><td>16 + 23 + 51 + 2 + 31 + 24 + 2 + 59</td><td><strong>208</strong></td></tr>
        <tr><td>Toward 199</td><td>65, 67, 98, 122, 124, 183, then reverse: 37, 14</td><td>12 + 2 + 31 + 24 + 2 + 59 + 146 + 23</td><td><strong>299</strong></td></tr>
      </tbody></table></div>
      <h4>2. C-LOOK</h4>
      <div class="table-wrap"><table class="table-compact"><thead><tr><th>Initial direction</th><th>Service sequence</th><th>Movement calculation</th><th>Total</th></tr></thead><tbody>
        <tr><td>Toward 0</td><td>37, 14; jump to 183; then 124, 122, 98, 67, 65</td><td>16 + 23 + 169 + 59 + 2 + 24 + 31 + 2</td><td><strong>326</strong></td></tr>
        <tr><td>Toward 199</td><td>65, 67, 98, 122, 124, 183; jump to 14; then 37</td><td>12 + 2 + 31 + 24 + 2 + 59 + 169 + 23</td><td><strong>322</strong></td></tr>
      </tbody></table></div>
      <h4>3. LOOK vs C-LOOK</h4>
      <ul>
        <li><strong>LOOK</strong> reverses at the last request, so it avoids travelling to cylinder 0 or 199 unnecessarily.</li>
        <li><strong>C-LOOK</strong> services only in one direction, then jumps to the farthest request on the other side. The jump is counted as movement.</li>
        <li>C-LOOK gives more uniform waiting than LOOK, but the jump adds overhead; neither algorithm goes to the disk boundary unless a request is there.</li>
      </ul>
      <div class="revision-strip"><strong>Final answer:</strong> LOOK toward 0 = 208; toward 199 = 299. C-LOOK toward 0 = 326; toward 199 = 322. C-LOOK jump counted.</div>
    `,
    keywords: ["LOOK", "C-LOOK", "head movement", "last request", "return jump", "direction", "starvation", "disk scheduling"],
    revision: "LOOK toward 0 = 208, toward 199 = 299. C-LOOK toward 0 = 326, toward 199 = 322. Jump counted.",
    variation: "Change the head or queue; LOOK reverses at the last request, C-LOOK jumps to the lowest/highest pending request."
  }
];
