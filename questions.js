window.OS_THEORY = [
  {
    id: "pyq-os-types",
    section: "pyq",
    module: "I",
    topic: "Operating System Types",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "C", "E"],
    sourceDetail: "Mid 2024-25 Q1; Mid 2025-26 Q1; Mid 2026-27 Q1 (as listed in the supplied extracts)",
    question: "Short notes / comparison: Time-Sharing System, Real-Time System, Multiprogramming System. Also compare Multiprogramming vs Multitasking and Multiprogramming vs Multiprocessing, with advantages.",
    answer: `
      <p><strong>Operating system</strong> hardware aur user ke beech interface hai. OS type batata hai ki computer resources kaise manage hote hain aur user ko kaisa service model milta hai.</p>
      <h4>1. Multiprogramming System</h4>
      <p>Isme ek se zyada programs main memory me rakhe jate hain. Jab running program I/O ka wait karta hai, CPU doosre program ko de diya jata hai. Iska main goal <strong>CPU utilisation</strong> badhana hai. Isme time slicing zaroori nahi hoti; switch I/O wait par ho sakta hai.</p>
      <h4>2. Multitasking System</h4>
      <p>Multitasking multiprogramming ka interactive extension hai. CPU ko chhote <strong>time slices</strong> me processes ke beech switch kiya jata hai, taaki user ko lagta hai ki sab programs saath chal rahe hain. Example: desktop/laptop par browser, music player aur editor ek saath chalna.</p>
      <h4>3. Multiprocessing System</h4>
      <p>Isme do ya zyada CPUs/cores hote hain jo <strong>simultaneously</strong> execute kar sakte hain. True parallelism milta hai; throughput, speed aur reliability improve hoti hai. Symmetric multiprocessing (SMP) me saare CPUs equal hote hain; asymmetric me ek master CPU hota hai. Multiprogramming <em>program count</em> badhati hai, multiprocessing <em>processor count</em>.</p>
      <h4>4. Time-Sharing System</h4>
      <p>Time-sharing (multi-user interactive system) me CPU time ko quanta me divide karke multiple users/processes ko rotate kiya jata hai. Goal <strong>fast response time</strong> aur fairness hai. Example: Linux/UNIX multiuser server. Round Robin iska classic scheduling example hai.</p>
      <h4>5. Real-Time System</h4>
      <p>Real-time system me result sahi hone ke saath <strong>deadline</strong> par hona bhi zaroori hai. Hard real-time me deadline miss disaster ho sakta hai (airbag, flight control); soft real-time me quality kam hoti hai (video streaming). Scheduling deterministic aur priority-based hoti hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Multiprogramming</th><th>Multitasking</th><th>Multiprocessing</th></tr></thead><tbody>
        <tr><td>Main goal</td><td>CPU utilisation</td><td>Interactive response</td><td>Parallel execution</td></tr>
        <tr><td>CPU</td><td>Usually one CPU</td><td>One or more</td><td>Two or more CPUs/cores</td></tr>
        <tr><td>Switch</td><td>I/O wait par</td><td>Time slice/I/O par</td><td>Processes truly parallel</td></tr>
        <tr><td>Example</td><td>Batch job system</td><td>Desktop OS</td><td>Multicore server</td></tr>
      </tbody></table></div>
      <div class="callout callout-info"><strong>3-mark answer:</strong> define the asked types and give one example each. <strong>5-mark answer:</strong> add the comparison table and a line on advantages.</div>
      <div class="revision-strip"><strong>Exam line:</strong> Multiprogramming keeps multiple programs in memory for CPU utilisation; multitasking adds time slicing for interactivity; multiprocessing uses multiple CPUs for true parallelism; time-sharing targets fair response; real-time targets deadlines.</div>
    `,
    keywords: ["multiprogramming", "multitasking", "multiprocessing", "time-sharing", "real-time", "CPU utilisation", "response time", "deadline", "parallelism"],
    revision: "Multiprogramming = CPU utilisation; multitasking = interactive time slicing; multiprocessing = multiple CPUs; time-sharing = fair response; real-time = deadline.",
    variation: "A scenario-based question can ask you to identify which OS type is suitable for a ticket counter, a nuclear plant controller or a single-user desktop."
  },
  {
    id: "pyq-os-functions",
    section: "pyq",
    module: "I",
    topic: "OS Functions and Services",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "C"],
    sourceDetail: "Mid 2024-25 Q7; Mid 2025-26 Q7",
    question: "Explain the main functions/services of an Operating System.",
    answer: `
      <p><strong>Operating System (OS)</strong> ek system software hai jo user aur hardware ke beech interface ka kaam karta hai. Ye resources ko allocate, protect aur manage karta hai, aur applications ko convenient services deta hai.</p>
      <h4>Main functions</h4>
      <ul>
        <li><strong>Process management:</strong> process create/delete, scheduling, synchronization, IPC aur deadlock handling.</li>
        <li><strong>Memory management:</strong> process ko memory allocate karna, paging/segmentation, protection aur virtual memory.</li>
        <li><strong>File management:</strong> files/directories create, read, write, delete, access control aur space management.</li>
        <li><strong>Device/I/O management:</strong> device drivers, buffering, caching, spooling aur disk scheduling.</li>
        <li><strong>Protection and security:</strong> authentication, permissions, ACLs aur unauthorized access se defence.</li>
        <li><strong>Resource allocation and accounting:</strong> CPU, memory, devices aur users ke usage ka record.</li>
      </ul>
      <h4>Services visible to users</h4>
      <ul>
        <li>User interface (CLI/GUI), program execution, I/O operations, file-system manipulation.</li>
        <li>Communication between processes; error detection and reporting.</li>
      </ul>
      <h4>Services for efficient system operation</h4>
      <ul>
        <li>Resource allocation, accounting, protection and security.</li>
      </ul>
      <p><strong>Example:</strong> Jab aap editor me file save karte hain, OS file system ko write request deta hai, disk blocks allocate karta hai, permissions check karta hai aur I/O complete hone par application ko notify karta hai.</p>
      <div class="callout callout-info"><strong>3-mark answer:</strong> 5–6 functions with one line each. <strong>5-mark answer:</strong> user services and system services ke headings banao, phir example.</div>
      <div class="revision-strip"><strong>Memory trick:</strong> Process, Memory, File, Device, Protection, Accounting — “PMFDPA”.</div>
    `,
    keywords: ["process management", "memory management", "file management", "device management", "protection", "resource allocation", "accounting", "user interface", "program execution"],
    revision: "OS = interface + resource manager. Main services: process, memory, file, I/O, protection/security, accounting, UI, communication, error detection.",
    variation: "Question may ask only “services” or distinguish user services from system services."
  },
  {
    id: "pyq-process-states",
    section: "pyq",
    module: "I",
    topic: "Process States and Transitions",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "C", "E"],
    sourceDetail: "Mid 2024-25 Q2; Mid 2025-26 Q2; Mid 2026-27 Q2",
    question: "Draw and explain the five-state process diagram. Explain the transitions between the states and the role of different schedulers.",
    answer: `
      <p><strong>Process</strong> program in execution hai. Process apni lifetime me different states se guzarta hai; OS PCB me current state store karta hai.</p>
      <div class="state-flow">
        <div class="state-box">New<small>process created</small></div><span class="state-arrow">→<small>admitted</small></span>
        <div class="state-box">Ready<small>waiting for CPU</small></div><span class="state-arrow">→<small>dispatch</small></span>
        <div class="state-box">Running<small>using CPU</small></div><span class="state-arrow">→<small>exit</small></span>
        <div class="state-box">Terminated<small>finished</small></div>
      </div>
      <div class="state-flow">
        <div class="state-box">Running</div><span class="state-arrow">→<small>I/O or event wait</small></span>
        <div class="state-box">Waiting<small>blocked</small></div><span class="state-arrow">→<small>I/O completion</small></span>
        <div class="state-box">Ready</div>
      </div>
      <div class="table-wrap"><table><thead><tr><th>State</th><th>Meaning</th><th>Typical transition</th></tr></thead><tbody>
        <tr><td>New</td><td>Process create ho raha hai; PCB ban raha hai.</td><td>Admitted → Ready</td></tr>
        <tr><td>Ready</td><td>Process run karne ke liye ready hai, CPU ka wait.</td><td>Dispatcher → Running</td></tr>
        <tr><td>Running</td><td>CPU instructions execute ho rahi hain.</td><td>Exit → Terminated; wait → Waiting; preempt → Ready</td></tr>
        <tr><td>Waiting</td><td>I/O ya event complete hone ka wait.</td><td>I/O completion → Ready</td></tr>
        <tr><td>Terminated</td><td>Execution complete; resources release.</td><td>PCB removed</td></tr>
      </tbody></table></div>
      <h4>Important transitions</h4>
      <ul>
        <li><strong>Ready → Running:</strong> short-term scheduler CPU assign karta hai; dispatcher context switch karta hai.</li>
        <li><strong>Running → Ready:</strong> time quantum expire ya higher-priority process ne preempt kiya.</li>
        <li><strong>Running → Waiting:</strong> process I/O request ya semaphore/event ka wait karta hai.</li>
        <li><strong>Waiting → Ready:</strong> I/O complete ya event occur; process dobara CPU ke liye compete karta hai.</li>
        <li><strong>Running → Terminated:</strong> process exit ya error.</li>
      </ul>
      <p><strong>Scheduler connection:</strong> long-term scheduler new jobs ko ready queue me laata hai; short-term scheduler ready se running choose karta hai; medium-term scheduler process ko suspend/swap karke memory pressure kam karta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Not every process goes through Waiting; CPU-bound process can go Ready → Running → Ready. Diagram + transition labels compulsory.</div>
    `,
    keywords: ["New", "Ready", "Running", "Waiting", "Terminated", "admitted", "dispatch", "preemption", "I/O completion", "PCB"],
    revision: "Five states: New → Ready → Running → Terminated; Running ↔ Waiting; Running → Ready on preemption. Long-term admits, short-term dispatches, medium-term swaps.",
    variation: "Could ask only the diagram, only scheduler roles, or a scenario such as “process issues a disk read — which transition?”"
  },
  {
    id: "pyq-schedulers",
    section: "pyq",
    module: "I",
    topic: "Scheduler Types",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "E"],
    sourceDetail: "Mid 2024-25 Q2 (scheduler role); Mid 2026-27 Q4",
    question: "Explain Long-Term, Short-Term and Medium-Term Schedulers.",
    answer: `
      <p>Scheduler ka kaam decide karna hai ki kaunsa process kab CPU/memory receive karega. Process management me teen levels ke schedulers hote hain.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Long-Term Scheduler</th><th>Short-Term Scheduler</th><th>Medium-Term Scheduler</th></tr></thead><tbody>
        <tr><td>Also called</td><td>Job scheduler</td><td>CPU scheduler</td><td>Swapper</td></tr>
        <tr><td>Selects from</td><td>Job pool → Ready queue</td><td>Ready queue → CPU</td><td>Memory ↔ suspended queue</td></tr>
        <tr><td>Frequency</td><td>Low; seconds/minutes</td><td>Very high; milliseconds</td><td>Occasional, under memory pressure</td></tr>
        <tr><td>Main goal</td><td>Degree of multiprogramming and good process mix</td><td>Fast CPU dispatch</td><td>Reduce memory pressure / improve response</td></tr>
        <tr><td>Effect</td><td>Controls how many processes enter memory</td><td>Controls which ready process runs</td><td>Suspends and resumes processes</td></tr>
      </tbody></table></div>
      <ul>
        <li><strong>Long-term:</strong> I/O-bound aur CPU-bound processes ka balance rakhta hai. Bahut zyada jobs admit karne se memory pressure badh sakta hai.</li>
        <li><strong>Short-term:</strong> Scheduling algorithms (FCFS, SJF, RR, priority) yahin apply hote hain. Iska decision fast hona chahiye kyunki har context switch par chalta hai.</li>
        <li><strong>Medium-term:</strong> Process ko memory se disk par swap karke suspended state me bhejta hai, aur zaroorat par wapas laata hai. Isse degree of multiprogramming temporarily kam hoti hai.</li>
      </ul>
      <div class="revision-strip"><strong>One-line:</strong> Long-term = memory me kaun aaye; short-term = CPU kaun le; medium-term = memory se kaun bahar/andar jaye.</div>
    `,
    keywords: ["long-term scheduler", "short-term scheduler", "medium-term scheduler", "job scheduler", "CPU scheduler", "swapper", "degree of multiprogramming", "context switch"],
    revision: "Long = admit jobs; short = CPU dispatch; medium = swap/suspend. Short-term is fastest and most frequent.",
    variation: "Question may ask “which scheduler controls degree of multiprogramming?” or “why is short-term scheduler fastest?”"
  },
  {
    id: "pyq-monolithic-microkernel",
    section: "pyq",
    module: "I",
    topic: "OS Structure / Kernels",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "C", "E"],
    sourceDetail: "Mid 2024-25 Q3; Mid 2025-26 Q3; Mid 2026-27 Q3",
    question: "Compare Monolithic and Microkernel operating-system structures. Which one would you recommend and why?",
    answer: `
      <p><strong>Kernel</strong> OS ka privileged core hai jo process, memory, devices aur system calls manage karta hai. Kernel structure decide karta hai ki OS services kernel ke andar rahengi ya user space me.</p>
      <h4>Monolithic kernel</h4>
      <p>Saare major OS services — process management, memory, file system, device drivers, networking — kernel space me ek large program ke roop me hote hain. Services direct function calls se communicate karti hain. Examples: traditional UNIX, Linux.</p>
      <ul><li><strong>Advantages:</strong> fast (function call/IPC overhead kam), simple internal design for many services, mature performance.</li><li><strong>Disadvantages:</strong> kernel bada, bug/fault poore system ko crash kar sakta hai, drivers add/remove karna risky, maintenance tough.</li></ul>
      <h4>Microkernel</h4>
      <p>Kernel me sirf minimal services rehti hain: basic scheduling, memory protection, IPC. File system, drivers, network stack user-space servers ke roop me chalte hain aur message passing se communicate karte hain. Examples: MINIX, QNX.</p>
      <ul><li><strong>Advantages:</strong> better isolation/reliability (driver crash OS ko nahi giraata), easier extension, security, small trusted core.</li><li><strong>Disadvantages:</strong> frequent IPC/message passing se slower, complex coordination, performance overhead.</li></ul>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Monolithic</th><th>Microkernel</th></tr></thead><tbody>
        <tr><td>Services</td><td>Mostly kernel space</td><td>Minimal kernel; rest user space</td></tr>
        <tr><td>Communication</td><td>Direct function call</td><td>Message passing/IPC</td></tr>
        <tr><td>Speed</td><td>Usually faster</td><td>Usually slower</td></tr>
        <tr><td>Reliability/security</td><td>Lower isolation</td><td>Higher isolation</td></tr>
        <tr><td>Examples</td><td>UNIX, Linux</td><td>MINIX, QNX</td></tr>
      </tbody></table></div>
      <p><strong>Recommendation:</strong> High-performance general-purpose systems ke liye monolithic/hybrid practical hai. Safety-critical, embedded aur highly reliable systems ke liye microkernel better hai. Real systems often hybrid hote hain (performance + modularity). Answer me reason clearly likho; “always best” mat likho.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Monolithic = performance, larger trusted core; microkernel = isolation, extensibility, IPC cost.</div>
    `,
    keywords: ["monolithic kernel", "microkernel", "kernel space", "user space", "message passing", "IPC", "reliability", "extensibility", "performance"],
    revision: "Monolithic: all services in kernel, fast but less isolated. Microkernel: minimal kernel + user-space servers, safer but IPC overhead. Recommend based on performance vs reliability needs.",
    variation: "May ask advantages/disadvantages only, examples, or “recommend for an embedded safety-critical device”."
  },
  {
    id: "pyq-critical-section",
    section: "pyq",
    module: "I",
    topic: "Process Synchronization",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "D", "AS2"],
    sourceDetail: "Mid 2024-25 Q8; End 2025-26 Q4; Assignment 2 Q1",
    question: "Explain the Critical Section Problem, its three requirements, and Peterson's solution. Why is Peterson's solution limited in modern multithreaded/multicore environments?",
    answer: `
      <p><strong>Critical section (CS)</strong> code ka woh part hai jo shared resource — variable, file, buffer — ko access karta hai. Agar do processes bina synchronization ke CS me enter karein to <strong>race condition</strong> aa sakti hai aur result timing par depend karega.</p>
      <h4>Three requirements</h4>
      <ol>
        <li><strong>Mutual Exclusion:</strong> ek time par sirf ek process critical section me ho.</li>
        <li><strong>Progress:</strong> agar CS free hai aur kuch processes enter karna chahte hain, to decision finite time me hona chahiye; koi process indefinitely block na kare.</li>
        <li><strong>Bounded Waiting:</strong> ek process ko CS ke liye wait karte hue infinite time tak ignore nahi kiya ja sakta; wait ki bound honi chahiye.</li>
      </ol>
      <h4>Peterson's solution (two processes)</h4>
      <pre><code>int turn;
boolean flag[2] = {false, false};

// process i, other process j
do {
    flag[i] = true;       // I want to enter
    turn = j;             // give the other process a chance
    while (flag[j] &amp;&amp; turn == j) {
        // busy wait
    }

    // CRITICAL SECTION

    flag[i] = false;      // exit
    // remainder section
} while (true);</code></pre>
      <p><strong>Why it works:</strong> Dono processes apna flag set karte hain. Agar dono enter karna chahte hain, <code>turn</code> ek process ko wait karata hai. Jab doosra process CS se bahar aata hai, waiting process enter kar sakta hai. Isse mutual exclusion milti hai; progress bhi milti hai kyunki turn decision force karta hai; bounded waiting bhi satisfy hoti hai.</p>
      <h4>Limitations</h4>
      <ul>
        <li><strong>Only two processes:</strong> general N-process solution nahi hai.</li>
        <li><strong>Busy waiting:</strong> CPU waste hota hai.</li>
        <li><strong>Memory ordering:</strong> modern CPUs/compilers instructions reorder kar sakte hain; without memory barriers/atomics, algorithm fail ho sakta hai.</li>
        <li><strong>Multicore caches:</strong> flag/turn updates ko visible banane ke liye hardware support chahiye.</li>
        <li><strong>Not scalable:</strong> practical systems mutex, semaphores, atomic test-and-set/compare-and-swap, monitors use karte hain.</li>
      </ul>
      <div class="revision-strip"><strong>Exam line:</strong> Critical section protects shared data; three conditions = Mutual Exclusion, Progress, Bounded Waiting. Peterson = two-process software solution with flag + turn, but busy waiting and memory-order limitations.</div>
    `,
    keywords: ["race condition", "critical section", "mutual exclusion", "progress", "bounded waiting", "Peterson's solution", "flag", "turn", "busy waiting", "memory barrier", "atomic"],
    revision: "CS problem: protect shared data. Requirements: ME, progress, bounded waiting. Peterson uses flag[] + turn; fails to scale and needs memory ordering guarantees.",
    variation: "Could ask only the three conditions, a software solution, or “why Peterson is not used in modern OS?”."
  },
  {
    id: "pyq-semaphores",
    section: "pyq",
    module: "I",
    topic: "Semaphores",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "AS2"],
    sourceDetail: "Mid 2024-25 Q4; Assignment 2 Q2 and Q3",
    question: "What is a semaphore? Explain counting and binary semaphores, wait() and signal() functions, their purpose and limitations.",
    answer: `
      <p><strong>Semaphore</strong> ek synchronization variable hai jise sirf do atomic operations se access kiya jata hai: <strong>wait()</strong> (P) aur <strong>signal()</strong> (V). Semaphore shared resource ke available instances ya condition ko represent karta hai.</p>
      <h4>wait() and signal()</h4>
      <pre><code>wait(S) {
    while (S &lt;= 0)
        ;        // busy wait
    S = S - 1;
}

signal(S) {
    S = S + 1;
}</code></pre>
      <p>Blocking implementation me process wait queue me chala jata hai aur signal par wake up hota hai; busy-waiting version CPU waste karta hai.</p>
      <h4>Binary vs counting semaphore</h4>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Binary semaphore</th><th>Counting semaphore</th></tr></thead><tbody>
        <tr><td>Values</td><td>0 or 1</td><td>0 to N (resource count)</td></tr>
        <tr><td>Use</td><td>Mutual exclusion, one resource</td><td>N identical resources</td></tr>
        <tr><td>Example</td><td>Mutex for a printer</td><td>Buffer slots / parking spaces</td></tr>
        <tr><td>Operation</td><td>Lock/unlock equivalent</td><td>Acquire/release one unit</td></tr>
      </tbody></table></div>
      <h4>Purpose</h4>
      <ul><li>Mutual exclusion in critical sections.</li><li>Ordering/coordination between processes (producer must wait for empty slot, consumer for full slot).</li><li>Counting limited resources.</li></ul>
      <h4>Limitations</h4>
      <ul>
        <li>Wrong order of wait() calls deadlock de sakta hai.</li>
        <li>Busy waiting (spinlock) CPU waste kar sakta hai.</li>
        <li>No ownership: koi bhi process signal kar sakta hai, programming errors aasan.</li>
        <li>Priority inversion aur starvation possible.</li>
        <li>Large/scalable systems me complex; monitors/condition variables safer abstraction dete hain.</li>
      </ul>
      <p><strong>Example:</strong> Ek printer ke liye binary semaphore <code>mutex=1</code>; print karne se pehle <code>wait(mutex)</code>, kaam ke baad <code>signal(mutex)</code>.</p>
      <div class="revision-strip"><strong>Exam line:</strong> semaphore = integer + atomic wait/signal; binary for mutex, counting for multiple resources; misuse can cause deadlock/starvation.</div>
    `,
    keywords: ["semaphore", "wait()", "signal()", "P", "V", "binary semaphore", "counting semaphore", "mutual exclusion", "atomic", "busy waiting", "deadlock"],
    revision: "Semaphore: atomic wait/signal. Binary 0/1 for mutex; counting 0..N for resources. Limitations: deadlock, busy waiting, no ownership, priority inversion.",
    variation: "May ask pseudocode only, binary vs counting, or “why semaphores can cause deadlock”."
  },
  {
    id: "pyq-bounded-buffer",
    section: "pyq",
    module: "I",
    topic: "Classical Synchronization",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["A", "AS2"],
    sourceDetail: "Mid 2024-25 Q5; Assignment 2 classical synchronization topic",
    question: "Solve the Bounded Buffer Producer-Consumer problem using semaphores. Explain why the order of wait() calls is important.",
    answer: `
      <p><strong>Bounded buffer</strong> me N slots hote hain. Producer item produce karke empty slot me daalta hai; consumer item nikaalta hai. Synchronization ke bina producer full buffer me likh sakta hai ya consumer empty buffer se padh sakta hai.</p>
      <h4>Semaphores</h4>
      <ul>
        <li><code>mutex = 1</code> — buffer access ke liye mutual exclusion.</li>
        <li><code>empty = N</code> — empty slots count.</li>
        <li><code>full = 0</code> — filled slots count.</li>
      </ul>
      <h4>Producer</h4>
      <pre><code>do {
    produce item;
    wait(empty);     // wait for an empty slot
    wait(mutex);     // enter critical section
    add item to buffer;
    signal(mutex);   // leave critical section
    signal(full);    // one more full slot
} while (true);</code></pre>
      <h4>Consumer</h4>
      <pre><code>do {
    wait(full);      // wait for an item
    wait(mutex);
    remove item from buffer;
    signal(mutex);
    signal(empty);   // one more empty slot
    consume item;
} while (true);</code></pre>
      <h4>Why wait() order matters</h4>
      <p>Producer ko <code>empty</code> ka wait pehle karna chahiye, phir <code>mutex</code>. Agar producer <code>wait(mutex)</code> hold karke <code>wait(empty)</code> par block ho jaye aur buffer full ho, to consumer <code>mutex</code> ke bina buffer access nahi kar sakta — deadlock. Isi tarah consumer ko <code>full</code> pehle wait karna chahiye, phir <code>mutex</code>.</p>
      <p><strong>Correct pattern:</strong> resource availability semaphore (empty/full) pehle, phir mutex. Signal order usually mutex release ke baad full/empty signal; both correct if critical section protected, but reverse order se unnecessary wakeups ho sakte hain.</p>
      <div class="revision-strip"><strong>Exam line:</strong> empty=N, full=0, mutex=1; producer waits empty then mutex; consumer waits full then mutex. Reversing empty/mutex can deadlock.</div>
    `,
    keywords: ["bounded buffer", "producer consumer", "mutex", "empty", "full", "wait()", "signal()", "critical section", "deadlock"],
    revision: "Buffer N: empty=N, full=0, mutex=1. Producer: wait(empty)→wait(mutex)→add→signal(mutex)→signal(full). Consumer mirror. Wrong wait order = deadlock.",
    variation: "May ask the code, count semaphore values, or explain what happens if mutex is acquired before empty."
  },
  {
    id: "pyq-dining-philosophers",
    section: "pyq",
    module: "I",
    topic: "Classical Synchronization",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["C", "AS2"],
    sourceDetail: "Mid 2025-26 Q8 alternative; Assignment 2 Q4",
    question: "Explain the Dining Philosophers problem and give a deadlock-free semaphore solution.",
    answer: `
      <p>Five philosophers ek round table par baithe hain; beech me food hai aur har philosopher ke left/right me ek fork hai. Khane ke liye dono forks chahiye. Agar har philosopher pehle left fork uthaye aur right ka wait kare, to <strong>circular wait</strong> se deadlock ho sakta hai.</p>
      <h4>Naive solution (deadlock possible)</h4>
      <pre><code>do {
    wait(fork[i]);          // left
    wait(fork[(i+1)%5]);    // right
    eat;
    signal(fork[(i+1)%5]);
    signal(fork[i]);
    think;
} while (true);</code></pre>
      <h4>Deadlock-free solution 1: at most four philosophers</h4>
      <pre><code>semaphore room = 4;   // N-1 for N philosophers
semaphore fork[5] = {1,1,1,1,1};

do {
    wait(room);        // only 4 may try at a time
    wait(fork[i]);     // left
    wait(fork[(i+1)%5]); // right
    eat;
    signal(fork[(i+1)%5]);
    signal(fork[i]);
    signal(room);
    think;
} while (true);</code></pre>
      <p><strong>Why deadlock-free:</strong> maximum four philosophers table par compete kar sakte hain. Agar sab four ek-ek fork pakad lein, paanchva fork free rahega, aur koi ek philosopher dono forks le kar kha sakta hai. Circular wait complete nahi hoti.</p>
      <h4>Other deadlock-free approaches</h4>
      <ul>
        <li><strong>Asymmetric order:</strong> last philosopher pehle right fork uthaye, baaki left; circular wait toot jati hai.</li>
        <li><strong>Atomic pickup:</strong> dono forks ek hi critical section me acquire karo (arbitrator/monitor).</li>
        <li><strong>Resource ordering:</strong> forks ko global order me request karo.</li>
      </ul>
      <p><strong>Starvation note:</strong> Room semaphore deadlock rokta hai, but fair queue ke bina starvation possible; practical solution me FIFO arbitrator use karo.</p>
      <div class="revision-strip"><strong>Exam line:</strong> 5 philosophers, 5 forks, dono forks chahiye. Naive left-then-right = deadlock. Room=N−1 or asymmetric order se circular wait break karo.</div>
    `,
    keywords: ["Dining Philosophers", "semaphore", "deadlock", "circular wait", "room semaphore", "resource ordering", "starvation", "arbitrator"],
    revision: "Dining Philosophers: N forks, each needs two. Naive left-right can deadlock. Deadlock-free: at most N−1 at table, asymmetric order, or atomic pickup.",
    variation: "May ask monitor solution, explain starvation, or ask why simply adding more forks is not the point."
  },
  {
    id: "pyq-deadlock-conditions",
    section: "pyq",
    module: "I",
    topic: "Deadlock",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["C", "D", "E"],
    sourceDetail: "Mid 2025-26 Q4; End 2025-26 Q10; Mid 2026-27 Q6",
    question: "What is deadlock? Explain the four necessary conditions of deadlock and how each can be prevented.",
    answer: `
      <p><strong>Deadlock</strong> aisi situation hai jisme do ya zyada processes permanently wait kar rahe hain; har process kisi resource ko hold karke doosre process ke resource ka wait kar raha hai, aur koi progress nahi ho sakti.</p>
      <h4>Four necessary conditions</h4>
      <ol>
        <li><strong>Mutual Exclusion:</strong> resource non-shareable hai; ek time par sirf ek process use kar sakta hai (e.g., printer).</li>
        <li><strong>Hold and Wait:</strong> process kam se kam ek resource hold karke baaki resources ka wait karta hai.</li>
        <li><strong>No Preemption:</strong> resource forcefully nahi chheena ja sakta; process khud release kare tab hi free hoga.</li>
        <li><strong>Circular Wait:</strong> processes ka closed chain: P1 P2 ka resource, P2 P3 ka, ... Pn P1 ka wait kar raha hai.</li>
      </ol>
      <h4>Prevention (break one condition)</h4>
      <div class="table-wrap"><table><thead><tr><th>Condition</th><th>Prevention technique</th><th>Practical issue</th></tr></thead><tbody>
        <tr><td>Mutual exclusion</td><td>Resource sharing allowed karo; spooling for printers</td><td>Har resource shareable nahi hota</td></tr>
        <tr><td>Hold and wait</td><td>Process start me saare resources request kare, ya hold kiye bina request kare</td><td>Low utilisation, starvation, future need pata hona chahiye</td></tr>
        <tr><td>No preemption</td><td>Resource preempt karke baad me resume/rollback</td><td>State save/restore costly; sab resources preemptible nahi</td></tr>
        <tr><td>Circular wait</td><td>Resources ko global order me request karo (e.g., lower ID pehle)</td><td>Order design aur adherence zaroori</td></tr>
      </tbody></table></div>
      <p><strong>Prevention vs avoidance:</strong> prevention conditions ko structurally break karta hai; avoidance (Banker's) har request par safe/unsafe state check karta hai. Detection wait-for graph banakar cycle dhoondhta hai; recovery me process terminate, resource preempt ya rollback karte hain.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Four conditions = Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait. Break any one to prevent deadlock; Banker's avoids by staying in a safe state.</div>
    `,
    keywords: ["deadlock", "mutual exclusion", "hold and wait", "no preemption", "circular wait", "prevention", "avoidance", "detection", "recovery"],
    revision: "Deadlock needs all four conditions simultaneously. Prevention breaks one; avoidance checks safe state; detection finds cycle; recovery terminates/preempts/rolls back.",
    variation: "May ask only four conditions, only prevention, or “why all four must hold together”."
  },
  {
    id: "pyq-io-buffering",
    section: "pyq",
    module: "II",
    topic: "I/O Management",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["B", "D", "E"],
    sourceDetail: "End 2024-25 Q6; End 2025-26 Q2; Mid 2026-27 Q7",
    question: "Explain buffering, spooling and caching. How do they contribute to I/O performance? Give examples.",
    answer: `
      <p>CPU, memory aur I/O devices ki speed different hoti hai. OS in techniques se speed mismatch, device sharing aur repeated access ke problems solve karta hai.</p>
      <h4>1. Buffering</h4>
      <p>Buffering data ke liye temporary memory area rakhta hai. Device se data pehle buffer me aata hai, phir process use karta hai. Isse fast CPU aur slow device ke beech speed mismatch absorb hota hai, interrupt frequency kam hoti hai aur data transfer overlap ho sakta hai.</p>
      <p><strong>Example:</strong> Keyboard input buffer, network socket buffer, double buffering in video playback.</p>
      <h4>2. Spooling</h4>
      <p>Spooling (Simultaneous Peripheral Operations On-Line) dedicated device ke jobs ko disk par queue me rakhta hai. Process turant job submit karke aage badh sakta hai; device baad me FIFO order me jobs process karta hai.</p>
      <p><strong>Example:</strong> Print spooler: multiple users print commands dete hain, OS unhe queue me rakhta hai aur printer ek-ek karke print karta hai.</p>
      <h4>3. Caching</h4>
      <p>Caching frequently used data ki copy faster storage me rakhta hai. Agar data cache me mil jaye to <strong>cache hit</strong>; warna <strong>cache miss</strong> aur original storage se data laana padta hai. Caching average access time kam karta hai.</p>
      <p><strong>Example:</strong> Page cache, disk cache, CPU cache. Spooling vs caching: spooling queue ke liye disk use karta hai; caching repeat access ke liye fast copy rakhta hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Buffering</th><th>Spooling</th><th>Caching</th></tr></thead><tbody>
        <tr><td>Purpose</td><td>Speed mismatch absorb karna</td><td>Dedicated device ke jobs queue karna</td><td>Repeated access fast karna</td></tr>
        <tr><td>Storage</td><td>Memory buffer</td><td>Disk spool area</td><td>Fast cache</td></tr>
        <tr><td>Example</td><td>Keyboard/network buffer</td><td>Print queue</td><td>Page/disk cache</td></tr>
        <tr><td>Key benefit</td><td>Overlap and fewer interrupts</td><td>Device sharing and asynchronous submission</td><td>Lower average access time</td></tr>
      </tbody></table></div>
      <p><strong>Performance contribution:</strong> Buffering CPU/device speed gap hide karta hai; spooling slow device ko multiple processes share karne deta hai; caching repeated I/O ko memory hit me convert karke latency kam karta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Buffer = temporary data area; spool = disk queue for device; cache = fast copy for reuse. All three improve throughput/response, but for different reasons.</div>
    `,
    keywords: ["buffering", "spooling", "caching", "speed mismatch", "cache hit", "print queue", "throughput", "latency", "interrupt"],
    revision: "Buffering absorbs speed mismatch; spooling queues dedicated-device jobs on disk; caching keeps frequently used data in fast storage. Buffer in memory, spool on disk, cache fast copy.",
    variation: "May ask only differences, a print-spooler scenario, or how each improves I/O performance."
  },
  {
    id: "pyq-io-subsystem",
    section: "pyq",
    module: "II",
    topic: "I/O Management",
    priority: 1,
    type: "theory",
    marks: null,
    sources: ["D", "B"],
    sourceDetail: "End 2025-26 Q1; End 2024-25 Q6 (I/O management context)",
    question: "Explain the I/O subsystem and its main functions.",
    answer: `
      <p><strong>I/O subsystem</strong> OS ka woh part hai jo applications aur physical I/O devices ke beech interface provide karta hai. Iska goal devices ki complexity hide karna, requests ko efficiently schedule karna aur data transfer ko reliable banana hai.</p>
      <h4>Main components</h4>
      <ul>
        <li><strong>Device drivers:</strong> specific device ko control karne wala kernel code; hardware registers aur commands handle karta hai.</li>
        <li><strong>Interrupt handler:</strong> device completion/error par CPU ko notify karta hai.</li>
        <li><strong>I/O scheduler:</strong> pending requests ko order karta hai (e.g., disk scheduling).</li>
        <li><strong>Buffering/caching/spooling:</strong> speed mismatch aur sharing handle karte hain.</li>
        <li><strong>Error handling and protection:</strong> invalid requests, permissions aur device errors manage karta hai.</li>
      </ul>
      <h4>Main functions</h4>
      <ol>
        <li>Device ko initialize/open/close karna aur device registers access karna.</li>
        <li>Application ki read/write request ko device command me convert karna.</li>
        <li>Data transfer ke liye polling, interrupt ya DMA use karna.</li>
        <li>I/O requests ko queue/schedule karna to seek time/response improve karna.</li>
        <li>Buffering, caching aur spooling se performance improve karna.</li>
        <li>Errors detect/recover karna aur device access ko protect karna.</li>
        <li>Accounting aur device allocation manage karna.</li>
      </ol>
      <p><strong>Example:</strong> File read request: OS file system se block number nikaalta hai, disk driver ko command deta hai, disk interrupt par data buffer me aata hai, phir process ko wake kiya jata hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> I/O subsystem = device drivers + interrupt handling + scheduling + buffering/caching/spooling + error/protection. It hides hardware details and improves performance.</div>
    `,
    keywords: ["I/O subsystem", "device driver", "interrupt", "DMA", "I/O scheduler", "buffering", "caching", "spooling", "error handling", "protection"],
    revision: "I/O subsystem manages devices, converts requests, schedules I/O, transfers data, handles errors and improves performance with buffering/caching/spooling.",
    variation: "May focus on functions only, or connect to disk scheduling, DMA or device drivers."
  },
  {
    id: "pyq-system-calls",
    section: "pyq",
    module: "II",
    topic: "System Calls",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["C", "D"],
    sourceDetail: "Mid 2025-26 Q5; End 2025-26 Q8",
    question: "What are system calls? Give three examples. Explain their usefulness in shell scripts that manage files, processes and I/O.",
    answer: `
      <p><strong>System call</strong> user program ka controlled request hai kernel ko kisi privileged operation ke liye. Normal code user mode me chalta hai; file, process, memory ya device access ke liye CPU privileged mode me switch karke kernel routine execute karta hai.</p>
      <h4>Common examples</h4>
      <ul>
        <li><strong>Process control:</strong> <code>fork()</code> child process banata hai; <code>exec()</code> naya program load karta hai; <code>wait()</code> child ke finish hone ka wait; <code>exit()</code> process terminate.</li>
        <li><strong>File management:</strong> <code>open()</code>, <code>read()</code>, <code>write()</code>, <code>close()</code>, <code>unlink()</code>.</li>
        <li><strong>I/O/device control:</strong> <code>ioctl()</code>, <code>read()</code>/<code>write()</code>, pipe/socket calls.</li>
      </ul>
      <h4>Usefulness in shell scripts</h4>
      <p>Shell script me jo commands likhte hain, wo often system calls invoke karte hain. Example:</p>
      <pre><code>cat notes.txt | grep "OS" &gt; result.txt</code></pre>
      <ul>
        <li><code>cat</code>/<code>grep</code> file open/read aur pipe/write system calls use karte hain.</li>
        <li>Redirection <code>&gt;</code> shell ke liye file create/open/dup2 jaisi system calls ke through hota hai.</li>
        <li><code>ps</code>, <code>kill</code> process-related system calls/information use karte hain.</li>
        <li><code>chmod</code> file permission system call se protection change karta hai.</li>
      </ul>
      <p><strong>Benefit:</strong> Shell scripts automation karte hain — file operations, process launch/wait, I/O redirection aur error status check — aur OS services safely use karte hain.</p>
      <div class="callout callout-info"><strong>3-mark answer:</strong> definition + fork/open/read examples. <strong>5-mark answer:</strong> add shell-script connection and why mode switch/protection is needed.</div>
      <div class="revision-strip"><strong>Exam line:</strong> System call = user-to-kernel request. fork/exec/wait, open/read/write/close, pipe/socket. Shell commands often system calls ke wrappers hote hain.</div>
    `,
    keywords: ["system call", "user mode", "kernel mode", "fork", "exec", "wait", "open", "read", "write", "shell script", "redirection"],
    revision: "System calls are controlled kernel entries for privileged operations. Examples: fork/exec/wait, open/read/write/close. Shell commands and redirection use them.",
    variation: "May ask system call vs function call, or “how does a shell execute a command?”."
  },
  {
    id: "pyq-file-allocation",
    section: "pyq",
    module: "II",
    topic: "File Systems",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B", "D"],
    sourceDetail: "End 2024-25 Q12; End 2025-26 Q12",
    question: "Compare Contiguous, Linked and Indexed file allocation. What happens when a file grows beyond its originally allocated contiguous space?",
    answer: `
      <p>File allocation method decide karta hai ki file ke blocks disk par kaise store honge aur directory unhe kaise locate karegi.</p>
      <h4>1. Contiguous allocation</h4>
      <p>File ko consecutive disk blocks me store kiya jata hai. Directory me start block aur length hoti hai. Sequential aur direct access dono fast hain; overhead kam hai.</p>
      <ul><li><strong>Problem:</strong> external fragmentation; file ka size pehle se pata hona chahiye; grow karna difficult.</li></ul>
      <h4>2. Linked allocation</h4>
      <p>Har block me next block ka pointer hota hai; directory sirf first/last block rakhti hai. File kisi bhi free block me grow kar sakti hai, external fragmentation nahi hoti.</p>
      <ul><li><strong>Problem:</strong> direct access costly (chain follow karni padti hai), pointer overhead, pointer damage se chain toot sakti hai. FAT linked allocation ka example hai.</li></ul>
      <h4>3. Indexed allocation</h4>
      <p>Ek index block me file ke data-block pointers hote hain. Directory index block ka address rakhti hai. Direct access fast; external fragmentation nahi hoti.</p>
      <ul><li><strong>Problem:</strong> small files ke liye bhi index block overhead; bahut badi files ke liye multilevel/combined indexing chahiye.</li></ul>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Contiguous</th><th>Linked</th><th>Indexed</th></tr></thead><tbody>
        <tr><td>Access</td><td>Sequential + direct</td><td>Mainly sequential</td><td>Direct</td></tr>
        <tr><td>Fragmentation</td><td>External</td><td>No external; pointer overhead</td><td>No external; index overhead</td></tr>
        <tr><td>File growth</td><td>Hard</td><td>Easy</td><td>Easy</td></tr>
        <tr><td>Directory entry</td><td>Start + length</td><td>First (and last) block</td><td>Index block address</td></tr>
      </tbody></table></div>
      <h4>Contiguous file growth beyond allocated space</h4>
      <p>Agar file apne original contiguous region se badi ho jaye, OS ko aage ka adjacent block chahiye. Agar adjacent block free nahi hai, OS generally:</p>
      <ol>
        <li>Disk par naya bada contiguous region dhoondhta hai.</li>
        <li>Poori file ko naye region me copy karta hai.</li>
        <li>Directory entry me naya start/length update karta hai.</li>
        <li>Purana region free kar deta hai.</li>
      </ol>
      <p>Isse external fragmentation aur costly copying hoti hai. Alternatives: extents (multiple contiguous chunks), linked allocation, indexed allocation, ya in-place growth ke liye pehle se extra space reserve karna.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Contiguous fast but growth/fragmentation problem; linked flexible but sequential; indexed direct but index overhead. Contiguous growth → find new contiguous space, copy, update directory.</div>
    `,
    keywords: ["contiguous allocation", "linked allocation", "indexed allocation", "external fragmentation", "direct access", "file growth", "FAT", "index block"],
    revision: "Contiguous: fast, external fragmentation, growth costly. Linked: flexible, sequential access, pointer overhead. Indexed: direct access, index-block overhead. Contiguous growth requires relocation/copy.",
    variation: "Could ask only comparison, or “why does contiguous allocation suffer from external fragmentation?”."
  },
  {
    id: "pyq-file-protection",
    section: "pyq",
    module: "II",
    topic: "File Protection and Security",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B", "D"],
    sourceDetail: "End 2024-25 Q13; End 2025-26 Q9",
    question: "Explain file permissions (read/write/execute), ACLs, user groups and role-based access control. How can a file be password-protected?",
    answer: `
      <p><strong>File protection</strong> unauthorized access se file ko bachata hai. <strong>Security</strong> broader hai: authentication, malware, network attacks aur data loss ko cover karta hai.</p>
      <h4>Read, Write, Execute permissions</h4>
      <ul>
        <li><strong>Read (r):</strong> file contents padhna/list karna.</li>
        <li><strong>Write (w):</strong> modify, append, delete content (delete directory permission par bhi depend karta hai).</li>
        <li><strong>Execute (x):</strong> program/script run karna; directory me enter/search karna.</li>
      </ul>
      <p>UNIX/Linux me permissions owner, group aur others ke liye rwx bits me set hote hain. Example: <code>755</code> = owner rwx, group r-x, others r-x. <code>chmod 640 file</code> = owner rw-, group r--, others ---.</p>
      <h4>Access Control List (ACL)</h4>
      <p>ACL file ke saath users/groups aur unke specific permissions ki list rakhti hai. Fine-grained control milta hai — e.g., user A read-only, user B read-write. Disadvantage: har file ke liye ACL manage karna complex ho sakta hai.</p>
      <h4>User groups</h4>
      <p>Users ko group me daal kar permissions group level par di ja sakti hain. Isse administration easy hota hai. Example: <code>students</code> group ko project file par read permission.</p>
      <h4>Role-Based Access Control (RBAC)</h4>
      <p>Permissions seedhe users ko nahi, <strong>roles</strong> ko di jaati hain; users roles assign hote hain. Example: <code>faculty</code> role read/write, <code>student</code> role read-only. Least privilege aur separation of duties support hoti hai; bade organisations ke liye better.</p>
      <h4>File password protection</h4>
      <p>Application file ko password se encrypt karta hai; password ke bina content readable nahi hota. OS-level permissions ke saath encryption best hai. Sirf password prompt par depend karna weak ho sakta hai agar file readable store hai ya password insecure hai. Strong approach: OS permissions + ACL/RBAC + encryption + secure password handling.</p>
      <div class="revision-strip"><strong>Exam line:</strong> rwx bits = basic protection; ACL = per-user/group list; groups = easier sharing; RBAC = role-based least privilege; password = application-level protection/encryption.</div>
    `,
    keywords: ["read", "write", "execute", "permissions", "chmod", "ACL", "user group", "RBAC", "least privilege", "password", "encryption"],
    revision: "rwx for owner/group/others. ACL fine-grained; groups simplify; RBAC maps roles to permissions. Password protection should use encryption, not just a prompt.",
    variation: "May ask octal permissions, ACL vs RBAC, or “why are file passwords not a substitute for permissions?”."
  },
  {
    id: "imp-paging-segmentation",
    section: "important",
    module: "I",
    topic: "Memory Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B", "AS2"],
    sourceDetail: "End 2024-25 Q4; Assignment 2 Q12",
    question: "Explain paging with segmentation. How does it work? Give advantages and compare it with pure paging and pure segmentation.",
    answer: `
      <p><strong>Paging with segmentation</strong> (combined scheme) process ke logical address space ko pehle variable-size segments me todta hai, phir har segment ko fixed-size pages me todta hai. Isse segmentation ka logical/programmer view aur paging ka simple physical allocation dono milte hain.</p>
      <h4>Working</h4>
      <ol>
        <li>Logical address = <strong>segment number + segment offset</strong>.</li>
        <li>Segment table entry me segment ka <strong>page-table base</strong> aur length hoti hai.</li>
        <li>Segment offset ko page number aur page offset me divide kiya jata hai.</li>
        <li>Segment ki page table page number ko physical frame se map karti hai.</li>
        <li>Physical address = frame number × page size + page offset.</li>
      </ol>
      <p><strong>Example:</strong> Segment 2 ka base page table P2 hai. Logical (2, 5300) me segment offset 5300; page size 1 KB ho to page = 5, offset = 180. P2[5] = frame 12; physical = 12×1024+180.</p>
      <h4>Advantages</h4>
      <ul>
        <li>Programmer ke liye logical segments (code, stack, data) ki protection/sharing easy.</li>
        <li>Physical memory allocation pages me hota hai, isliye external fragmentation nahi hoti.</li>
        <li>Large segment ko non-contiguous pages me store kiya ja sakta hai.</li>
        <li>Segment-level protection aur sharing possible.</li>
      </ul>
      <h4>Comparison</h4>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Pure Paging</th><th>Pure Segmentation</th><th>Paging + Segmentation</th></tr></thead><tbody>
        <tr><td>Unit</td><td>Fixed pages</td><td>Variable segments</td><td>Segments divided into pages</td></tr>
        <tr><td>Programmer view</td><td>Invisible</td><td>Visible logical segments</td><td>Visible segments</td></tr>
        <tr><td>Fragmentation</td><td>Internal only</td><td>External possible</td><td>Internal possible (page), no external</td></tr>
        <tr><td>Address translation</td><td>Page table</td><td>Segment table (base+limit)</td><td>Segment table → page table</td></tr>
        <tr><td>Complexity</td><td>Simple</td><td>Simple but variable allocation</td><td>Higher (two-level translation)</td></tr>
      </tbody></table></div>
      <p><strong>Disadvantage:</strong> translation me extra table lookup/TLB pressure, hardware complexity aur memory overhead. Still, protection + demand paging ke liye useful model hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Combined = segment table points to page tables. Segment gives logical protection, pages give non-contiguous physical allocation. Compare pure paging (internal frag) vs pure segmentation (external frag).</div>
    `,
    keywords: ["paging", "segmentation", "segment table", "page table", "logical address", "physical address", "internal fragmentation", "external fragmentation", "TLB"],
    revision: "Paging + segmentation: segment table → page table. Gives logical segments and page-based physical allocation; no external fragmentation but more translation overhead.",
    variation: "Could ask a diagram, advantages only, or compare all three schemes in a table."
  },
  {
    id: "imp-open-file-directory",
    section: "important",
    module: "II",
    topic: "File Systems",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "End 2024-25 Q8",
    question: "Explain open-file attributes and the single-level directory structure, with advantages and disadvantages.",
    answer: `
      <p><strong>Open-file attributes</strong> wo information hai jo OS file open hone par maintain karta hai. Directory entry permanent attributes rakhti hai; open-file table current session ki extra state rakhti hai.</p>
      <h4>Common open-file attributes</h4>
      <ul>
        <li><strong>File pointer:</strong> next read/write position.</li>
        <li><strong>File open count:</strong> kitne processes ne file open ki hai; last close par entry remove.</li>
        <li><strong>Access rights:</strong> read/write/execute permissions.</li>
        <li><strong>Disk location:</strong> starting block/index block address.</li>
        <li><strong>File size, type, owner, timestamps.</strong></li>
        <li><strong>Buffering/locking information.</strong></li>
      </ul>
      <h4>Single-level directory</h4>
      <p>Isme poore file system ke liye ek hi directory hoti hai aur saari files usme store hoti hain. Path sirf file name hota hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
        <tr><td>Simple to implement and understand</td><td>Name collision: do users same filename nahi rakh sakte</td></tr>
        <tr><td>Fast lookup in very small systems</td><td>No grouping/project separation</td></tr>
        <tr><td>Low overhead</td><td>Directory bahut badi hone par search slow</td></tr>
        <tr><td>Good for single-user/simple devices</td><td>No per-user isolation; poor scalability/sharing</td></tr>
      </tbody></table></div>
      <p><strong>Better alternatives:</strong> two-level directory (per user), tree-structured directory (hierarchical folders), acyclic graph (sharing).</p>
      <div class="revision-strip"><strong>Exam line:</strong> Open-file table stores pointer, count, access rights, location. Single-level directory = one directory, simple but name collisions and no grouping.</div>
    `,
    keywords: ["open-file table", "file pointer", "open count", "access rights", "single-level directory", "name collision", "tree directory"],
    revision: "Open-file attributes: pointer, open count, access rights, location, size, timestamps. Single-level directory simple but collision/scalability problems.",
    variation: "Could ask only attributes, only directory advantages/disadvantages, or compare with two-level/tree directories."
  },
  {
    id: "imp-disk-access-time",
    section: "important",
    module: "II",
    topic: "Disk Storage",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "End 2024-25 Q9",
    question: "Explain seek time, rotational latency and transfer time in disk access. Give the access-time formula.",
    answer: `
      <p>Disk par data access karne me head ko sahi track par le jaana, sahi sector ke rotation ka wait karna aur data transfer karna hota hai.</p>
      <h4>1. Seek time</h4>
      <p>Read/write head ko current track se target track tak move karne ka time. Average seek time manufacturer ki specification hoti hai; random access me major component.</p>
      <h4>2. Rotational latency</h4>
      <p>Head sahi track par pahunchne ke baad desired sector ke platter par aane ka wait. Average latency usually half rotation hoti hai:</p>
      <div class="formula-box">Average rotational latency = (60 ÷ RPM) ÷ 2 seconds</div>
      <p>Example: 7200 RPM → one rotation = 60/7200 = 8.33 ms; average latency ≈ 4.17 ms.</p>
      <h4>3. Transfer time</h4>
      <p>Actual data read/write hone ka time. Ye data size aur transfer rate par depend karta hai:</p>
      <div class="formula-box">Transfer time = data size ÷ transfer rate</div>
      <h4>Total access time</h4>
      <div class="formula-box">Access time = Seek time + Rotational latency + Transfer time + Controller overhead</div>
      <p><strong>Example:</strong> Seek = 8 ms, 7200 RPM average latency = 4.17 ms, transfer = 0.5 ms, controller = 0.2 ms → total ≈ 12.87 ms.</p>
      <p><strong>Note:</strong> Sequential access me seek time kam ho jata hai; random access me seek + latency dominate karte hain. Disk scheduling total seek time kam karne me help karta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Seek = move head; rotational latency = wait for sector (avg ½ rotation); transfer = data movement. Total = seek + latency + transfer + overhead.</div>
    `,
    keywords: ["seek time", "rotational latency", "transfer time", "access time", "RPM", "controller overhead", "sequential access", "random access"],
    revision: "Access time = seek + rotational latency + transfer + overhead. Average rotational latency = half rotation. Seek dominates random access.",
    variation: "A numerical may give RPM and data size; remember to convert ms/seconds consistently."
  },
  {
    id: "imp-shell-script-reverse",
    section: "important",
    module: "II",
    topic: "Shell Scripting",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "End 2024-25 Q7",
    question: "Write a shell script to reverse the digits of a user-entered number using a do-while-style loop.",
    answer: `
      <p>Bash me strict <code>do-while</code> loop nahi hota. Same behaviour ke liye <code>while true</code> aur <code>break</code> use karte hain: body pehle chalti hai, condition baad me check hoti hai.</p>
      <pre><code>#!/bin/bash

read -p "Enter a number: " n
rev=0

while true
do
    digit=$((n % 10))
    rev=$((rev * 10 + digit))
    n=$((n / 10))

    if [ "$n" -eq 0 ]; then
        break
    fi
done

echo "Reversed number: $rev"</code></pre>
      <h4>Working</h4>
      <ul>
        <li><code>n % 10</code> last digit nikaalta hai.</li>
        <li><code>rev * 10 + digit</code> reverse number banata hai.</li>
        <li><code>n / 10</code> last digit hata deta hai.</li>
        <li><code>n</code> zero hone par loop break hota hai, so input 0 bhi handle ho jata hai.</li>
      </ul>
      <p><strong>Run:</strong> <code>chmod +x reverse.sh</code> phir <code>./reverse.sh</code>. Example input 1234 → output 4321. Input 1200 → numeric reverse 21 (leading zero lost, as expected).</p>
      <div class="revision-strip"><strong>Exam line:</strong> Bash me do-while nahi hota; <code>while true</code> + break equivalent hai. Modulo se digit, divide se number reduce, multiply-add se reverse.</div>
    `,
    keywords: ["shell script", "do-while", "while true", "break", "modulo", "reverse digits", "bash", "chmod"],
    revision: "Bash has no do-while; emulate with while true + break. Extract last digit by %10, build reverse with rev*10+digit, reduce with /10.",
    variation: "Could ask to reverse a string, check palindrome, or use a for/while loop instead."
  },
  {
    id: "imp-linux-commands",
    section: "important",
    module: "II",
    topic: "Linux Commands",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "End 2024-25 Q10",
    question: "Write Linux commands to: (a) count currently connected users, (b) arrange files in ascending order of size, (c) display current date and time, (d) check home-directory disk usage, (e) display the current shell, and (f) sort a file by its second column.",
    answer: `
      <div class="table-wrap"><table><thead><tr><th>Task</th><th>Command</th><th>Explanation</th></tr></thead><tbody>
        <tr><td>Connected users</td><td><code>who | wc -l</code></td><td><code>who</code> login sessions list karta hai; <code>wc -l</code> lines count karta hai. Multiple sessions of one user can count separately; <code>who -q</code> summary deta hai.</td></tr>
        <tr><td>Files by ascending size</td><td><code>ls -lSr</code></td><td><code>-S</code> size se sort (largest first), <code>-r</code> reverse (smallest first), <code>-l</code> long listing.</td></tr>
        <tr><td>Current date/time</td><td><code>date</code></td><td>System date, time and timezone print karta hai.</td></tr>
        <tr><td>Home disk usage</td><td><code>du -sh ~</code></td><td><code>-s</code> summary, <code>-h</code> human-readable; <code>~</code> home directory.</td></tr>
        <tr><td>Current shell</td><td><code>echo $SHELL</code></td><td>Login shell path. Running shell ke liye <code>ps -p $$ -o comm=</code>.</td></tr>
        <tr><td>Sort by second column</td><td><code>sort -k2 filename</code></td><td><code>-k2</code> second field ko sort key banata hai. Numeric sort: <code>sort -k2,2n filename</code>.</td></tr>
      </tbody></table></div>
      <p><strong>Alternative for file sizes:</strong> <code>ls -l | sort -k5 -n</code> — 5th column file size hota hai. Directories ke size ke liye <code>du -ah</code> use karo.</p>
      <div class="revision-strip"><strong>Exam line:</strong> who|wc -l; ls -lSr; date; du -sh ~; echo $SHELL; sort -k2 file. Command ke saath short explanation likhna marks deta hai.</div>
    `,
    keywords: ["who", "wc", "ls -lSr", "date", "du -sh", "SHELL", "sort -k2", "Linux commands"],
    revision: "Connected users: who | wc -l. Ascending size: ls -lSr. Date: date. Home usage: du -sh ~. Shell: echo $SHELL. Second column: sort -k2 file.",
    variation: "Could ask for a pipeline, e.g., count users with who | wc -l, or sort numerically."
  },
  {
    id: "imp-dma",
    section: "important",
    module: "II",
    topic: "I/O Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "End 2024-25 Q5 alternative",
    question: "Explain Direct Memory Access (DMA), its benefits and challenges.",
    answer: `
      <p><strong>DMA (Direct Memory Access)</strong> ek hardware mechanism hai jisme device controller CPU ke through har byte transfer kiye bina memory aur device ke beech directly data transfer karta hai. CPU sirf transfer start/end handle karta hai.</p>
      <h4>Working</h4>
      <ol>
        <li>CPU DMA controller ko source address, destination address, count aur direction deta hai.</li>
        <li>DMA controller bus request karta hai aur bus grant milne par memory-device transfer karta hai.</li>
        <li>Transfer complete hone par DMA controller interrupt deta hai.</li>
        <li>CPU tab tak doosra kaam kar sakta hai (though bus contention hoti hai).</li>
      </ol>
      <h4>Benefits</h4>
      <ul>
        <li>CPU ko block I/O se offload karta hai; throughput improve hoti hai.</li>
        <li>Large transfers (disk, network) me per-byte interrupt overhead nahi hota.</li>
        <li>CPU computation aur I/O overlap ho sakte hain.</li>
      </ul>
      <h4>Challenges</h4>
      <ul>
        <li><strong>Bus contention / cycle stealing:</strong> DMA memory bus use karta hai, CPU ki memory access slow ho sakti hai.</li>
        <li><strong>Cache coherence:</strong> DMA memory update kare to CPU cache stale ho sakta hai; coherence handling chahiye.</li>
        <li><strong>Complexity and cost:</strong> extra controller, arbitration aur descriptor management.</li>
        <li><strong>Protection/security:</strong> DMA device ko arbitrary memory access se rokna zaroori; IOMMU use hota hai.</li>
        <li>Small transfers me setup overhead fayde se zyada ho sakta hai.</li>
      </ul>
      <div class="revision-strip"><strong>Exam line:</strong> DMA = device ↔ memory direct transfer, CPU only setup/completion. Benefits: offload, throughput. Challenges: bus contention, cache coherence, complexity, protection.</div>
    `,
    keywords: ["DMA", "DMA controller", "bus request", "cycle stealing", "cache coherence", "interrupt", "throughput", "IOMMU"],
    revision: "DMA transfers blocks directly between device and memory, CPU ko offload karta hai. Costs: bus contention, cache coherence, setup complexity, protection.",
    variation: "May compare programmed I/O, interrupt-driven I/O and DMA."
  },
  {
    id: "imp-process-thread-paging",
    section: "important",
    module: "I",
    topic: "Processes, Threads and Paging",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["D"],
    sourceDetail: "End 2025-26 Q5",
    question: "Define Process, Thread and Paging.",
    answer: `
      <h4>Process</h4>
      <p>Process <strong>program in execution</strong> hai. Iska apna address space, program counter, registers, stack, heap aur resources hote hain. OS PCB me process ki state, scheduling information, memory limits aur open files rakhta hai. Example: running Chrome process.</p>
      <h4>Thread</h4>
      <p>Thread process ke andar execution ka <strong>lightweight unit</strong> hai. Ek process ke threads code, data, heap aur files share karte hain, lekin har thread ke apne registers, stack aur program counter hote hain. Isse context switch sasta hota hai aur multicore par parallelism milti hai. Example: browser ke different tabs/threads.</p>
      <h4>Paging</h4>
      <p>Paging memory management technique hai jisme logical address space ko fixed-size <strong>pages</strong> aur physical memory ko same-size <strong>frames</strong> me divide kiya jata hai. Page table page number ko frame number se map karti hai. Pages non-contiguous frames me store ho sakte hain, isliye external fragmentation nahi hoti; last page me internal fragmentation possible hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Process = program + resources; Thread = execution unit sharing process resources; Paging = fixed pages → frames through page table.</div>
    `,
    keywords: ["process", "thread", "paging", "PCB", "address space", "page table", "frame", "internal fragmentation"],
    revision: "Process owns resources; thread is lightweight execution inside it; paging maps fixed pages to frames and avoids external fragmentation.",
    variation: "Could ask process vs thread in detail, or add PCB fields."
  },
  {
    id: "imp-memory-hierarchy",
    section: "important",
    module: "I",
    topic: "Memory Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q5",
    question: "Explain the memory hierarchy with respect to speed, capacity, access time and cost per bit.",
    answer: `
      <p>Memory hierarchy ka principle simple hai: fast memory small aur costly hoti hai; slow memory large aur cheap hoti hai. Locality of reference ki wajah se frequently used data fast levels me rakha jata hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Level</th><th>Speed</th><th>Capacity</th><th>Access Time</th><th>Cost per Bit</th></tr></thead><tbody>
        <tr><td>Registers</td><td>Fastest</td><td>Very small (bytes)</td><td>~1 CPU cycle</td><td>Highest</td></tr>
        <tr><td>Cache (L1/L2/L3)</td><td>Very fast</td><td>KB–MB</td><td>Few cycles</td><td>Very high</td></tr>
        <tr><td>Main memory (RAM)</td><td>Fast</td><td>GB</td><td>Tens–hundreds cycles</td><td>Moderate</td></tr>
        <tr><td>SSD</td><td>Moderate</td><td>Hundreds GB–TB</td><td>Microseconds</td><td>Lower</td></tr>
        <tr><td>Hard disk</td><td>Slow</td><td>TB</td><td>Milliseconds</td><td>Low</td></tr>
        <tr><td>Magnetic tape/backup</td><td>Slowest</td><td>Very large</td><td>Seconds–minutes</td><td>Lowest</td></tr>
      </tbody></table></div>
      <p><strong>Why hierarchy works:</strong> CPU usually same code/data ko baar-baar access karta hai (temporal and spatial locality). Fast cache hit se average access time improve hota hai, while large secondary storage capacity deta hai.</p>
      <p><strong>Trade-off:</strong> Registers/cache expensive hain isliye limited; disk cheap hai isliye large. Virtual memory pages ko disk se RAM me laakar isi hierarchy ka use karti hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Top = fast, small, costly; bottom = slow, large, cheap. Registers > cache > RAM > SSD > HDD > tape in speed/cost; reverse in capacity.</div>
    `,
    keywords: ["memory hierarchy", "registers", "cache", "main memory", "SSD", "disk", "access time", "cost per bit", "locality"],
    revision: "Registers fastest/costliest; cache next; RAM; SSD; HDD; tape slowest/cheapest. Capacity increases downward, speed/cost per bit decreases.",
    variation: "Could ask why cache improves performance, or compare any two levels."
  },
  {
    id: "imp-logical-physical",
    section: "important",
    module: "I",
    topic: "Memory Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q6",
    question: "Explain logical address space and physical address space.",
    answer: `
      <p><strong>Logical address</strong> CPU ke dwara generate kiya jata hai. Program isi address space ko dekhta hai; ise virtual address bhi kehte hain. Logical address space process ke saare valid logical addresses ka set hai.</p>
      <p><strong>Physical address</strong> actual main memory (RAM) ka address hai jahan data stored hota hai. Physical address space RAM ke available addresses ka set hai.</p>
      <h4>Translation</h4>
      <p>CPU logical address generate karta hai; <strong>MMU (Memory Management Unit)</strong> page/segment table ki help se physical address banata hai. Paging me logical address = page number + offset; page table frame number deta hai; physical address = frame number + same offset.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Logical Address</th><th>Physical Address</th></tr></thead><tbody>
        <tr><td>Generated by</td><td>CPU/program</td><td>MMU (translation ke baad)</td></tr>
        <tr><td>Also called</td><td>Virtual address</td><td>Real/RAM address</td></tr>
        <tr><td>Visibility</td><td>Program uses it</td><td>Program directly nahi dekhta</td></tr>
        <tr><td>Contiguity</td><td>Need not be contiguous in RAM</td><td>Actual frame/block location</td></tr>
        <tr><td>Size</td><td>Process virtual space</td><td>Installed physical memory</td></tr>
      </tbody></table></div>
      <p><strong>Why separate?</strong> Protection, relocation, sharing aur virtual memory possible hoti hai. Multiple processes same logical address use kar sakte hain; MMU unhe different physical frames me map karta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Logical = CPU-generated virtual address; Physical = actual RAM address. MMU page/segment table se map karta hai.</div>
    `,
    keywords: ["logical address", "virtual address", "physical address", "MMU", "page table", "frame", "address space", "relocation"],
    revision: "Logical/virtual generated by CPU; physical is actual RAM. MMU translates via page/segment table; enables protection and virtual memory.",
    variation: "May ask address-bit calculation or translation; use page number + offset."
  },
  {
    id: "imp-partitions",
    section: "important",
    module: "I",
    topic: "Memory Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q7",
    question: "Explain fixed and dynamic partition allocation in memory management.",
    answer: `
      <p>Contiguous memory allocation me process ko ek continuous memory region diya jata hai. Iske do common approaches hain.</p>
      <h4>Fixed Partitioning</h4>
      <p>Memory ko pehle se fixed-size partitions me divide kiya jata hai. Har partition me ek process load hota hai. Partition size se chhota process bhi poora partition occupy karta hai.</p>
      <ul>
        <li><strong>Advantage:</strong> simple, low overhead, easy protection via base/limit.</li>
        <li><strong>Disadvantage:</strong> <strong>internal fragmentation</strong>; process partition se bada ho to load nahi ho sakta; degree of multiprogramming fixed.</li>
      </ul>
      <h4>Dynamic Partitioning</h4>
      <p>Memory ko fixed partitions me nahi todte. Process ke size ke barabar contiguous hole allocate hota hai; bacha hua space naya hole ban jata hai. Allocation algorithms: First Fit, Best Fit, Worst Fit.</p>
      <ul>
        <li><strong>Advantage:</strong> flexible process size, internal fragmentation kam, memory utilisation better.</li>
        <li><strong>Disadvantage:</strong> <strong>external fragmentation</strong>; allocation/compaction overhead; holes manage karne padte hain.</li>
      </ul>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Fixed Partition</th><th>Dynamic Partition</th></tr></thead><tbody>
        <tr><td>Partition size</td><td>Predefined</td><td>Process size ke according</td></tr>
        <tr><td>Fragmentation</td><td>Internal</td><td>External</td></tr>
        <tr><td>Flexibility</td><td>Low</td><td>High</td></tr>
        <tr><td>Complexity</td><td>Simple</td><td>Needs algorithms/compaction</td></tr>
      </tbody></table></div>
      <p><strong>Compaction:</strong> dynamic allocation me free holes ko move karke ek bada contiguous block banaya ja sakta hai, but expensive and only possible if relocation supported.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Fixed = predefined partitions, internal fragmentation; dynamic = exact allocation, external fragmentation. First/Best/Worst Fit dynamic allocation me use hote hain.</div>
    `,
    keywords: ["fixed partition", "dynamic partition", "internal fragmentation", "external fragmentation", "First Fit", "compaction", "contiguous allocation"],
    revision: "Fixed partitions: predefined, internal fragmentation. Dynamic partitions: process-size holes, external fragmentation, allocation algorithms/compaction.",
    variation: "May ask which fragmentation occurs, or connect to First/Best/Worst Fit numericals."
  },
  {
    id: "imp-fit-theory",
    section: "important",
    module: "I",
    topic: "Memory Allocation Algorithms",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q8",
    question: "Explain First Fit, Best Fit and Worst Fit memory allocation with advantages and disadvantages.",
    answer: `
      <p>Dynamic partitioning me free memory holes ki list hoti hai. Naya process aane par OS decide karta hai kaunsa hole use hoga.</p>
      <h4>First Fit</h4>
      <p>Holes ko beginning se scan karo aur pehla hole jo process fit kare, allocate kar do. Fast and simple; low overhead. Problem: beginning ke small holes waste ho sakte hain aur external fragmentation badh sakti hai.</p>
      <h4>Best Fit</h4>
      <p>Sabse chhota hole choose karo jo process ke liye sufficient ho. Isse leftover space smallest hota hai, but scan poori list karni padti hai; tiny unusable holes ban sakte hain.</p>
      <h4>Worst Fit</h4>
      <p>Sabse bada hole choose karo. Leftover hole bada rehta hai aur future allocation ke liye useful ho sakta hai. Problem: large holes jaldi chhote ho jate hain; searching overhead; kuch cases me process fit hi nahi hota.</p>
      <div class="table-wrap"><table><thead><tr><th>Algorithm</th><th>Choice</th><th>Advantage</th><th>Disadvantage</th></tr></thead><tbody>
        <tr><td>First Fit</td><td>First sufficient hole</td><td>Fast, simple</td><td>Early holes fragment; external fragmentation</td></tr>
        <tr><td>Best Fit</td><td>Smallest sufficient hole</td><td>Least leftover per allocation</td><td>Full scan; tiny holes; slow</td></tr>
        <tr><td>Worst Fit</td><td>Largest hole</td><td>Large leftover remains usable</td><td>Large holes finish; full scan</td></tr>
      </tbody></table></div>
      <p><strong>Important:</strong> All three can cause external fragmentation; no algorithm guarantees optimal allocation. First Fit often good average performance; Best Fit minimises immediate waste but may create tiny holes.</p>
      <div class="revision-strip"><strong>Exam line:</strong> First = first fit; Best = smallest sufficient; Worst = largest. Trade-off between speed and leftover size; all suffer external fragmentation.</div>
    `,
    keywords: ["First Fit", "Best Fit", "Worst Fit", "holes", "external fragmentation", "variable partition", "allocation"],
    revision: "First Fit first sufficient, Best Fit smallest sufficient, Worst Fit largest. All can cause external fragmentation; best fit creates tiny holes.",
    variation: "Will likely be a numerical; show hole sizes after every allocation."
  },
  {
    id: "imp-fragmentation",
    section: "important",
    module: "I",
    topic: "Memory Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q9",
    question: "Explain internal and external fragmentation with examples.",
    answer: `
      <p><strong>Fragmentation</strong> memory ka waste hai jo allocation strategy ki wajah se hota hai.</p>
      <h4>Internal Fragmentation</h4>
      <p>Jab fixed-size block/partition/page allocate hoti hai aur process usse chhota hota hai, to block ke andar bacha space waste ho jata hai. Ye space allocated block ke andar hota hai, isliye <strong>internal</strong>.</p>
      <p><strong>Example:</strong> Page size 4 KB; process ka last page sirf 1 KB use karta hai. 3 KB internal fragmentation hai. Fixed partition me 500 KB partition me 350 KB process load ho to 150 KB waste.</p>
      <h4>External Fragmentation</h4>
      <p>Free memory total me sufficient hoti hai, lekin contiguous hole nahi hota. Isliye naya process load nahi ho pata. Free space allocated blocks ke beech me hota hai, isliye <strong>external</strong>.</p>
      <p><strong>Example:</strong> RAM me 100 KB + 150 KB + 200 KB ke free holes hain, total 450 KB, lekin 400 KB contiguous process load nahi ho sakta.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Internal</th><th>External</th></tr></thead><tbody>
        <tr><td>Location</td><td>Inside allocated block</td><td>Between free blocks</td></tr>
        <tr><td>Cause</td><td>Fixed block size</td><td>Variable allocation</td></tr>
        <tr><td>Seen in</td><td>Paging, fixed partitions</td><td>Segmentation, dynamic partitions</td></tr>
        <tr><td>Fix</td><td>Smaller page/block, better sizing</td><td>Compaction, paging</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Exam line:</strong> Internal = waste inside allocated block; external = enough total free memory but no contiguous hole. Paging has internal, segmentation/dynamic partitioning has external.</div>
    `,
    keywords: ["internal fragmentation", "external fragmentation", "paging", "segmentation", "fixed partition", "dynamic partition", "compaction"],
    revision: "Internal: inside fixed block/page. External: between free blocks, total free enough but not contiguous. Paging internal; segmentation external.",
    variation: "Could ask which scheme has which fragmentation, or calculate wasted space."
  },
  {
    id: "imp-segmentation",
    section: "important",
    module: "I",
    topic: "Segmentation",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q12",
    question: "Explain segmentation with a diagram and compare it with paging.",
    answer: `
      <p><strong>Segmentation</strong> process ke logical address space ko variable-size logical parts me divide karta hai, jaise code segment, data segment, stack segment. Har segment ka apna name/number, base address aur length (limit) hota hai.</p>
      <h4>Address translation</h4>
      <p>Logical address = <strong>segment number + offset</strong>. Segment table se base aur limit milti hai. Hardware pehle <code>offset &lt; limit</code> check karta hai; valid hone par <strong>physical = base + offset</strong>.</p>
      <div class="state-flow">
        <div class="state-box">Logical address<small>segment + offset</small></div>
        <span class="state-arrow">→</span>
        <div class="state-box">Segment table<small>base, limit</small></div>
        <span class="state-arrow">→<small>check</small></span>
        <div class="state-box">Base + offset<small>physical address</small></div>
      </div>
      <h4>Advantages</h4>
      <ul>
        <li>Programmer ke logical view ke close; code/data/stack alag segments.</li>
        <li>Per-segment protection and sharing possible.</li>
        <li>Segment size variable hone se internal fragmentation nahi hoti.</li>
      </ul>
      <h4>Disadvantages</h4>
      <ul>
        <li>Variable-size allocation se <strong>external fragmentation</strong>.</li>
        <li>Segment table overhead; hardware support needed.</li>
        <li>Compaction ki zaroorat pad sakti hai.</li>
      </ul>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Paging</th><th>Segmentation</th></tr></thead><tbody>
        <tr><td>Unit size</td><td>Fixed</td><td>Variable</td></tr>
        <tr><td>Logical view</td><td>Not visible to programmer</td><td>Visible logical parts</td></tr>
        <tr><td>Address</td><td>Page + offset</td><td>Segment + offset</td></tr>
        <tr><td>Table</td><td>Page table</td><td>Segment table</td></tr>
        <tr><td>Fragmentation</td><td>Internal</td><td>External</td></tr>
        <tr><td>Protection</td><td>Per page</td><td>Per logical segment</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Exam line:</strong> Segment = logical variable-size block; base + limit; offset check; external fragmentation. Paging = fixed pages; internal fragmentation; no external fragmentation.</div>
    `,
    keywords: ["segmentation", "segment table", "base", "limit", "offset", "external fragmentation", "logical address", "paging"],
    revision: "Segment table stores base+limit. Check offset < limit; physical = base+offset. Variable segments → external fragmentation; logical protection/sharing.",
    variation: "Numerical may give a segment table and ask for physical addresses or invalid offsets."
  },
  {
    id: "imp-virtual-demand-paging",
    section: "important",
    module: "I",
    topic: "Virtual Memory",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B", "D"],
    sourceDetail: "Syllabus topic linked to End 2024-25 Q2 and End 2025-26 Q7",
    question: "Explain virtual memory and demand paging. What happens on a page fault?",
    answer: `
      <p><strong>Virtual memory</strong> process ko physical RAM se bada logical address space use karne deti hai. Sirf currently required pages memory me rakhe jate hain; baaki secondary storage par rehte hain.</p>
      <h4>Demand paging</h4>
      <p>Demand paging me page tab load hota hai jab process us page ko access karta hai. Isse program start-up fast hota hai aur memory efficient use hoti hai. Page table me <strong>valid-invalid bit</strong> batata hai page memory me hai ya nahi.</p>
      <h4>Page-fault handling</h4>
      <ol>
        <li>CPU page access karta hai; valid bit 0 hai to page fault trap aata hai.</li>
        <li>OS page ki disk location find karta hai.</li>
        <li>Free frame milta hai; nahi to page replacement algorithm se victim choose hota hai.</li>
        <li>Victim dirty ho to disk par write-back hota hai.</li>
        <li>Required page frame me load hota hai; page table/TLB update hoti hai.</li>
        <li>Faulting instruction restart hoti hai.</li>
      </ol>
      <div class="formula-box">EAT = (1 − p) × memory access time + p × page-fault service time</div>
      <p>Jahan p = page-fault rate. Fault rate badhne par EAT bahut badh jata hai; isliye locality aur page replacement important hai.</p>
      <h4>Benefits / costs</h4>
      <ul><li>Benefits: larger logical memory, multiprogramming, demand loading, sharing and protection.</li><li>Costs: page-fault overhead, disk I/O, page-table/TLB overhead, thrashing risk.</li></ul>
      <div class="revision-strip"><strong>Exam line:</strong> Virtual memory = illusion of large memory; demand paging loads on fault. Page fault → trap, locate page, choose frame/victim, load, update tables, restart instruction.</div>
    `,
    keywords: ["virtual memory", "demand paging", "page fault", "valid-invalid bit", "EAT", "TLB", "page replacement", "thrashing"],
    revision: "Virtual memory uses disk to extend logical space. Demand paging loads pages on fault. Fault steps: trap → locate → frame/victim → load → update → restart.",
    variation: "Could ask EAT numerical, page-fault steps, or why demand paging improves memory utilisation."
  },
  {
    id: "imp-file-access",
    section: "important",
    module: "II",
    topic: "File Systems",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q22",
    question: "Compare sequential and direct file access methods.",
    answer: `
      <h4>Sequential access</h4>
      <p>File ko beginning se end tak order me read/write kiya jata hai. Har read ke baad file pointer next position par chala jata hai. Ye simple hai aur tape/log files ke liye natural. Random record access karna costly hai kyunki beech ke records scan karne padte hain.</p>
      <h4>Direct / random access</h4>
      <p>File ke kisi bhi block/record ko direct access kiya ja sakta hai; file pointer ko seek karke desired location par le jaate hain. Disk files ke liye useful; databases aur large files me fast random access deta hai. Iske liye block index/location calculation chahiye.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Sequential</th><th>Direct</th></tr></thead><tbody>
        <tr><td>Access order</td><td>Beginning → end</td><td>Any block/record</td></tr>
        <tr><td>Speed</td><td>Fast for full scan</td><td>Fast for random lookup</td></tr>
        <tr><td>Implementation</td><td>Simple pointer</td><td>Needs seek/index calculation</td></tr>
        <tr><td>Example</td><td>Text log, tape</td><td>Database, disk file</td></tr>
      </tbody></table></div>
      <p><strong>Indexed access</strong> ek third approach hai: index file keys ko block addresses se map karti hai; bade databases me efficient lookup deti hai. File organization aur access method ko separate decisions samjho.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Sequential = next record, simple, scan-friendly; direct = jump to any block, random-access friendly; indexed = key → block via index.</div>
    `,
    keywords: ["sequential access", "direct access", "random access", "file pointer", "indexed access", "file organization"],
    revision: "Sequential reads next; direct seeks to any block; indexed uses a key index. Sequential is simple, direct supports random access.",
    variation: "May ask which method suits a payroll file vs a log file."
  },
  {
    id: "imp-directory-structures",
    section: "important",
    module: "II",
    topic: "File Systems",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "End 2024-25 Q8 (single-level); syllabus directory structures",
    question: "Explain single-level, two-level and tree-structured directory structures with advantages and disadvantages.",
    answer: `
      <p>Directory file names ko file control blocks/locations se map karti hai. Directory structure decide karta hai files ko organise, search, share aur protect kaise kiya jayega.</p>
      <h4>Single-level</h4>
      <p>Ek hi directory me saari files. Simple, but name collisions, no grouping, large search time, poor multiuser support.</p>
      <h4>Two-level</h4>
      <p>Ek master directory jisme per-user directories hain. Har user apne namespace me same filename use kar sakta hai. Better isolation and search; sharing across users limited, groups awkward.</p>
      <h4>Tree-structured</h4>
      <p>Directories ka hierarchy; root se branches. Users folders/subfolders bana sakte hain. Path names unique hote hain; searching/grouping efficient. Absolute/relative paths use hote hain. Sharing difficult because tree strict hierarchy hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Structure</th><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
        <tr><td>Single-level</td><td>Simple, low overhead</td><td>Name collisions, no grouping, poor scaling</td></tr>
        <tr><td>Two-level</td><td>Per-user isolation, duplicate names allowed</td><td>Limited sharing, management overhead</td></tr>
        <tr><td>Tree</td><td>Hierarchy, grouping, efficient search</td><td>Sharing needs links; deep paths</td></tr>
        <tr><td>Acyclic graph</td><td>Sharing via links</td><td>Cycles must be prevented; deletion complexity</td></tr>
      </tbody></table></div>
      <p><strong>Note:</strong> Acyclic graph/general graph directories allow sharing; hard links/soft links use hote hain. Cycles ko prevent karna zaroori hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Single = one directory; two-level = per-user; tree = hierarchy; acyclic graph = sharing. Trade-off: simplicity vs scalability/sharing.</div>
    `,
    keywords: ["single-level directory", "two-level directory", "tree directory", "acyclic graph", "path name", "sharing", "name collision"],
    revision: "Single-level simple but collisions; two-level per-user; tree hierarchical and scalable; acyclic graph supports sharing with cycle control.",
    variation: "Could ask only single-level advantages/disadvantages (actual PYQ), or tree vs graph."
  },
  {
    id: "imp-file-system-implementation",
    section: "important",
    module: "II",
    topic: "File Systems",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: file system implementation",
    question: "Explain file-system implementation: on-disk structures, in-memory structures and free-space management.",
    answer: `
      <p>File system disk par files/directories ko organise karta hai aur memory me metadata cache karta hai.</p>
      <h4>On-disk structures</h4>
      <ul>
        <li><strong>Boot block:</strong> boot code/partition information.</li>
        <li><strong>Superblock:</strong> file system type, size, free blocks/inodes, root directory location.</li>
        <li><strong>Inode/index node:</strong> file metadata (owner, permissions, size, timestamps, block pointers).</li>
        <li><strong>Data blocks:</strong> actual file contents.</li>
        <li><strong>Free-space structures:</strong> bitmap or linked list of free blocks.</li>
      </ul>
      <h4>In-memory structures</h4>
      <ul>
        <li>Mount table, superblock copy, directory cache, open-file table, per-process file descriptors.</li>
        <li>Inode cache aur page cache performance improve karte hain.</li>
      </ul>
      <h4>Free-space management</h4>
      <p><strong>Bitmap:</strong> har block ke liye 1 bit; 1 = free/used; fast but fixed overhead. <strong>Linked list:</strong> free blocks ki chain; no extra bitmap but traversal costly. Allocation methods (contiguous/linked/indexed) decide block mapping.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Disk: boot block, superblock, inodes, data blocks, free-space map. Memory: mount table, caches, open-file table. Free space: bitmap or linked list.</div>
    `,
    keywords: ["superblock", "inode", "boot block", "free-space bitmap", "open-file table", "inode cache", "file system implementation"],
    revision: "On disk: boot block, superblock, inodes, data blocks, free-space map. Memory: caches and open-file tables. Bitmap is fast free-space tracking.",
    variation: "May ask inode contents, bitmap vs linked free list, or directory implementation."
  },
  {
    id: "imp-ipc",
    section: "important",
    module: "I",
    topic: "Inter-Process Communication",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["C"],
    sourceDetail: "Syllabus: Inter-Process Communication (process management)",
    question: "Explain Inter-Process Communication (IPC) and its common mechanisms.",
    answer: `
      <p><strong>IPC</strong> do ya zyada processes ke beech data/control information exchange karne ka mechanism hai. Processes ka address space separate hota hai, isliye direct variable sharing possible nahi.</p>
      <h4>1. Shared memory</h4>
      <p>OS processes ke liye common memory region map karta hai. Processes us region ko read/write karte hain. Fastest IPC kyunki data copy kam hota hai, but synchronization (semaphore/mutex) zaroori hai.</p>
      <h4>2. Message passing</h4>
      <p>Processes messages send/receive karte hain. Direct/indirect, blocking/non-blocking, buffered/unbuffered ho sakta hai. Kernel involved hota hai, so slower than shared memory but isolation better.</p>
      <h4>Other mechanisms</h4>
      <ul>
        <li><strong>Pipes:</strong> unidirectional byte stream; related processes ke liye common.</li>
        <li><strong>Named pipes/FIFOs:</strong> unrelated processes bhi use kar sakte hain.</li>
        <li><strong>Signals:</strong> asynchronous notification (e.g., SIGKILL).</li>
        <li><strong>Sockets:</strong> network/local IPC; client-server.</li>
        <li><strong>Message queues, semaphores, shared memory segments (System V/POSIX).</strong></li>
      </ul>
      <p><strong>Issues:</strong> synchronization, deadlock, message ordering, buffering, security and access control.</p>
      <div class="revision-strip"><strong>Exam line:</strong> IPC = process communication. Shared memory fast but needs sync; message passing isolated but kernel overhead. Pipes, signals, sockets, queues.</div>
    `,
    keywords: ["IPC", "shared memory", "message passing", "pipe", "FIFO", "signal", "socket", "message queue", "synchronization"],
    revision: "IPC mechanisms: shared memory (fast, sync needed), message passing (kernel-mediated), pipes, signals, sockets, queues. Address spaces separate hote hain.",
    variation: "May compare shared memory vs message passing or ask a producer-consumer pipe example."
  },
  {
    id: "imp-threads",
    section: "important",
    module: "I",
    topic: "Threads",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["D"],
    sourceDetail: "End 2025-26 Q5 (thread definition); syllabus thread management",
    question: "Explain threads and their management. Compare user-level and kernel-level threads.",
    answer: `
      <p><strong>Thread</strong> process ke andar execution ka lightweight unit hai. Threads process ke code, data, heap aur open files share karte hain, lekin har thread ke apne registers, program counter, stack aur thread ID hote hain.</p>
      <h4>Benefits</h4>
      <ul>
        <li>Responsiveness: ek thread blocked ho to doosra UI/kaam continue kar sakta hai.</li>
        <li>Resource sharing: shared memory se communication easy.</li>
        <li>Lower creation/context-switch cost than process.</li>
        <li>Multicore scalability: multiple threads parallel chal sakte hain.</li>
      </ul>
      <h4>User-level vs kernel-level threads</h4>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>User-level threads (ULT)</th><th>Kernel-level threads (KLT)</th></tr></thead><tbody>
        <tr><td>Managed by</td><td>User-space thread library</td><td>Kernel</td></tr>
        <tr><td>Context switch</td><td>Fast, no kernel mode</td><td>Slower, kernel involvement</td></tr>
        <tr><td>Blocking system call</td><td>May block whole process</td><td>Other threads can run</td></tr>
        <tr><td>Multicore</td><td>Limited unless mapped</td><td>True parallel execution</td></tr>
        <tr><td>Examples</td><td>Green threads</td><td>Linux pthreads (NPTL)</td></tr>
      </tbody></table></div>
      <h4>Multithreading models</h4>
      <ul><li><strong>Many-to-one:</strong> many ULTs → one KLT; efficient but no true parallelism.</li><li><strong>One-to-one:</strong> each ULT → one KLT; parallelism but overhead.</li><li><strong>Many-to-many:</strong> many ULTs → many KLTs; flexible but complex.</li></ul>
      <p><strong>Management issues:</strong> thread creation/termination, scheduling, synchronization, cancellation, thread-local storage, race conditions and deadlock.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Thread shares process resources but has own stack/registers/PC. ULT fast but blocking issue; KLT parallel but kernel overhead. Models: many-to-one, one-to-one, many-to-many.</div>
    `,
    keywords: ["thread", "ULT", "KLT", "pthreads", "context switch", "multicore", "many-to-one", "one-to-one", "many-to-many", "thread cancellation"],
    revision: "Thread = lightweight execution unit sharing process resources. ULT user-space fast but blocking; KLT kernel-scheduled parallel. Models: M:1, 1:1, M:N.",
    variation: "Could ask process vs thread, benefits, or which model supports multicore best."
  },
  {
    id: "imp-multiuser-multiprocessor",
    section: "important",
    module: "I",
    topic: "Operating System Types",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["E"],
    sourceDetail: "Syllabus: multiuser and multiprocessor systems; Mid 2026-27 Q1 (multiprocessing)",
    question: "Explain multiuser and multiprocessor operating systems with advantages.",
    answer: `
      <h4>Multiuser OS</h4>
      <p>Ek computer ko multiple users simultaneously use kar sakte hain. OS time-sharing se CPU time divide karta hai, per-user files/permissions isolate karta hai aur accounting karta hai. Example: Linux server with multiple SSH users.</p>
      <ul><li><strong>Advantages:</strong> hardware sharing, central administration, cost-effective, resource utilisation better.</li><li><strong>Challenges:</strong> protection/privacy, fair scheduling, quota management, security.</li></ul>
      <h4>Multiprocessor OS</h4>
      <p>Do ya zyada CPUs/cores ek memory/device set share karte hain. <strong>SMP</strong> me saare processors equal hote hain; OS kisi bhi processor par run kar sakta hai. <strong>Asymmetric</strong> me master processor scheduling karta hai. UMA/NUMA memory architectures possible hain.</p>
      <ul>
        <li><strong>Advantages:</strong> higher throughput, true parallelism, better reliability/graceful degradation, scalable performance.</li>
        <li><strong>Challenges:</strong> cache coherence, bus/memory contention, synchronization, scheduling, kernel locking, failure handling.</li>
      </ul>
      <p><strong>Difference:</strong> multiuser = multiple users share one system; multiprocessor = multiple CPUs execute in parallel. Dono combine ho sakte hain (multiuser multiprocessor server).</p>
      <div class="revision-strip"><strong>Exam line:</strong> Multiuser = many users, time-sharing + protection. Multiprocessor = many CPUs, parallel execution + coherence/synchronization challenges.</div>
    `,
    keywords: ["multiuser", "multiprocessor", "SMP", "asymmetric multiprocessing", "UMA", "NUMA", "throughput", "cache coherence", "graceful degradation"],
    revision: "Multiuser shares one system among users with protection; multiprocessor uses multiple CPUs for parallelism. SMP equal CPUs; asymmetric has master.",
    variation: "May compare multiprogramming vs multiprocessing, or ask advantages/challenges of SMP."
  },
  {
    id: "imp-preemptive",
    section: "important",
    module: "I",
    topic: "CPU Scheduling",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["C", "D", "E"],
    sourceDetail: "Syllabus: preemptive and non-preemptive scheduling; supports the CPU numericals",
    question: "Differentiate preemptive and non-preemptive CPU scheduling with examples.",
    answer: `
      <p><strong>Non-preemptive scheduling</strong> me running process ko forcefully CPU se nahi hataya jata. Wo complete ho, I/O ka wait kare ya voluntarily yield kare tabhi CPU free hota hai. <strong>Preemptive scheduling</strong> me OS running process ko interrupt karke CPU kisi doosre process ko de sakta hai, usually time quantum ya higher priority ki wajah se.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Non-Preemptive</th><th>Preemptive</th></tr></thead><tbody>
        <tr><td>Interrupt running process</td><td>No</td><td>Yes</td></tr>
        <tr><td>Examples</td><td>FCFS, non-preemptive SJF, non-preemptive priority</td><td>Round Robin, SRTF, preemptive priority</td></tr>
        <tr><td>Response time</td><td>Can be poor; long job blocks others</td><td>Better/interactive</td></tr>
        <tr><td>Context switches</td><td>Fewer</td><td>More</td></tr>
        <tr><td>Overhead</td><td>Lower</td><td>Higher</td></tr>
        <tr><td>Race/synchronization</td><td>Simpler</td><td>Shared data access me more care</td></tr>
      </tbody></table></div>
      <p><strong>Example:</strong> FCFS me 20-second job pehle aa jaye to chhote jobs wait karte hain. RR me har process 2–4 time units ke baad rotate hota hai, isliye interactive response better milta hai.</p>
      <p><strong>Exam tip:</strong> Numerical ke question me “preemptive/non-preemptive” clearly underlined karo; same process table ke answers badal jate hain.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Non-preemptive = no forced CPU removal (FCFS, SJF); preemptive = interrupt/preempt (RR, SRTF). Preemptive gives response but costs context switches.</div>
    `,
    keywords: ["preemptive", "non-preemptive", "FCFS", "SJF", "round robin", "SRTF", "context switch", "response time"],
    revision: "Non-preemptive: FCFS/SJF, no interruption, low overhead. Preemptive: RR/SRTF/priority, better response, more context switches.",
    variation: "May ask whether RR is preemptive, or compare overhead and response time."
  },
  {
    id: "imp-priority-hrrn",
    section: "important",
    module: "I",
    topic: "CPU Scheduling",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["C", "E"],
    sourceDetail: "Syllabus: priority scheduling and HRRN; numerical support",
    question: "Explain Priority Scheduling and Highest Response Ratio Next (HRRN). How does HRRN reduce starvation?",
    answer: `
      <h4>Priority Scheduling</h4>
      <p>Har process ko priority di jaati hai; highest-priority ready process CPU leta hai. Priority preemptive ya non-preemptive ho sakti hai. Static priority me value fix rehti hai; dynamic priority me wait/age ke saath badalti hai.</p>
      <ul>
        <li><strong>Advantage:</strong> important/real-time work ko preference milti hai.</li>
        <li><strong>Disadvantage:</strong> low-priority processes <strong>starve</strong> kar sakte hain. Solution: <strong>aging</strong> — wait time ke saath priority badhana.</li>
      </ul>
      <h4>HRRN</h4>
      <p>HRRN non-preemptive scheduling hai. Jab CPU free hota hai, har ready process ka response ratio calculate kiya jata hai:</p>
      <div class="formula-box">Response Ratio = (Waiting Time + Burst Time) ÷ Burst Time = 1 + WT/BT</div>
      <p>Sabse zyada response ratio wala process next run karta hai. Short jobs ko low waiting time par chance milta hai; long-waiting jobs ka ratio bhi time ke saath badhta hai, isliye starvation kam hoti hai.</p>
      <p><strong>Example:</strong> At time 9, P3 has waited 5 with BT 4 → ratio 2.25; P4 has waited 3 with BT 5 → ratio 1.6. P3 runs next.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Priority = highest priority first; aging solves starvation. HRRN = (WT+BT)/BT; highest ratio next; balances short jobs and long waiters.</div>
    `,
    keywords: ["priority scheduling", "starvation", "aging", "HRRN", "response ratio", "waiting time", "burst time", "non-preemptive"],
    revision: "Priority can starve low-priority jobs; aging fixes it. HRRN chooses largest (WT+BT)/BT, giving long waiters a chance.",
    variation: "Numerical may ask HRRN selection at a time instant; show ratio calculation."
  },
  {
    id: "imp-lcn-srtf-terms",
    section: "important",
    module: "I",
    topic: "CPU Scheduling Terminology",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["E", "C"],
    sourceDetail: "Syllabus terms: Least Complete Next, Shortest Time to Go",
    question: "Explain the syllabus terms “Least Complete Next” and “Shortest Time to Go” in CPU scheduling.",
    answer: `
      <div class="callout callout-warning"><strong>Terminology note:</strong> “Least Complete Next” is not a universally standard algorithm name in common OS textbooks. The official syllabus lists it, so you should know the likely interpretation, but in the exam clearly state your assumption instead of presenting it as a universally fixed definition.</div>
      <h4>Shortest Time to Go</h4>
      <p>Ye <strong>Shortest Remaining Time First (SRTF)</strong> ka descriptive naam hai. Har arrival par current process ka remaining burst aur naye process ka burst compare hota hai; smallest “time to go” (remaining CPU time) wala process run karta hai. Ye preemptive SJF hai.</p>
      <h4>Least Complete Next</h4>
      <p>Is term ko “least remaining completion time next” ya “process closest to completion” ke roop me interpret kiya ja sakta hai. Practically ye SRTF/SJF family ka hi idea hai: jis process ko complete hone me sabse kam kaam bacha hai, use next choose karo. Kuch notes me ise “least completed” (least CPU time consumed) ke sense me bhi use kar sakte hain.</p>
      <div class="table-wrap"><table><thead><tr><th>Term</th><th>Likely meaning</th><th>Relation</th></tr></thead><tbody>
        <tr><td>Shortest Time to Go</td><td>Smallest remaining burst</td><td>SRTF (preemptive SJF)</td></tr>
        <tr><td>Least Complete Next</td><td>Process nearest to completion / least remaining work</td><td>SJF/SRTF family; interpret with assumption</td></tr>
      </tbody></table></div>
      <p><strong>Exam approach:</strong> Definition likho, formula/selection rule likho, assumption clearly state karo, phir small example. Agar class notes me is term ki exact definition di gayi hai, wahi ko priority do.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Shortest Time to Go = SRTF (smallest remaining time). Least Complete Next = likely closest-to-completion/least remaining work; not a universal standard name, so state the interpretation.</div>
    `,
    keywords: ["Shortest Time to Go", "Least Complete Next", "SRTF", "SJF", "remaining burst", "scheduling terminology"],
    revision: "Shortest Time to Go ≈ SRTF. Least Complete Next is not standard; interpret as nearest completion/least remaining work and state the assumption.",
    variation: "If the exam defines it in the question, follow that definition; otherwise write the assumption clearly."
  },
  {
    id: "imp-shell-types",
    section: "important",
    module: "II",
    topic: "Shell",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: shell and types of shells",
    question: "What is a shell? Explain common types of shells.",
    answer: `
      <p><strong>Shell</strong> command interpreter hai. User jo command type karta hai, shell use parse karke built-in command, utility program ya system call me convert karta hai. Shell scripting, variables, pipes, redirection aur job control bhi provide karta hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Shell</th><th>Key features</th></tr></thead><tbody>
        <tr><td>Bourne shell (<code>sh</code>)</td><td>Classic UNIX shell; simple scripting, widely portable.</td></tr>
        <tr><td>Bash</td><td>Bourne-Again Shell; Linux default often; history, tab completion, arrays, arithmetic.</td></tr>
        <tr><td>C shell (<code>csh</code>)</td><td>C-like syntax, aliases, history; interactive features.</td></tr>
        <tr><td>Korn shell (<code>ksh</code>)</td><td>Bourne-compatible plus advanced scripting, arithmetic, job control.</td></tr>
        <tr><td>Zsh / Fish</td><td>Modern interactive features, completion, themes; Fish has friendlier syntax.</td></tr>
      </tbody></table></div>
      <p><strong>Login shell:</strong> login ke waqt start hone wala shell; <code>echo $SHELL</code> uska path batata hai. Current running shell ke liye <code>ps -p $$ -o comm=</code>. Available shells <code>/etc/shells</code> me hote hain.</p>
      <p><strong>Shell script shebang:</strong> <code>#!/bin/bash</code> batata hai kaunsa interpreter script run karega.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Shell = command interpreter + scripting environment. Types: sh, bash, csh, ksh, zsh/fish. $SHELL login shell, $$ current shell PID.</div>
    `,
    keywords: ["shell", "Bourne shell", "bash", "csh", "ksh", "zsh", "fish", "login shell", "shebang"],
    revision: "Shell interprets commands. Common: sh, bash, csh, ksh, zsh/fish. $SHELL login shell; shebang chooses script interpreter.",
    variation: "May ask difference between shell and kernel, or how to check current shell."
  },
  {
    id: "imp-vi-editor",
    section: "important",
    module: "II",
    topic: "Linux Editors",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: Linux editors, vi editor modes",
    question: "Explain the vi editor and its modes with common commands.",
    answer: `
      <p><strong>vi</strong> Linux/UNIX ka classic modal text editor hai. “Modal” matlab same keys mode ke hisaab se different kaam karti hain.</p>
      <h4>Three modes</h4>
      <ol>
        <li><strong>Command/Normal mode:</strong> cursor movement, delete, copy, paste, search. Editor start hote hi isi mode me hota hai. <code>Esc</code> se yahan wapas aate hain.</li>
        <li><strong>Insert mode:</strong> text type/edit karne ke liye. <code>i</code>, <code>a</code>, <code>o</code> se enter.</li>
        <li><strong>Ex/colon mode:</strong> save, quit, search-replace, line numbers. Command mode se <code>:</code> type karke enter.</li>
      </ol>
      <div class="table-wrap"><table><thead><tr><th>Command</th><th>Mode</th><th>Use</th></tr></thead><tbody>
        <tr><td><code>i</code></td><td>Command → Insert</td><td>Insert before cursor</td></tr>
        <tr><td><code>Esc</code></td><td>Insert → Command</td><td>Return to normal mode</td></tr>
        <tr><td><code>:w</code></td><td>Ex</td><td>Save</td></tr>
        <tr><td><code>:q</code></td><td>Ex</td><td>Quit</td></tr>
        <tr><td><code>:wq</code></td><td>Ex</td><td>Save and quit</td></tr>
        <tr><td><code>:q!</code></td><td>Ex</td><td>Quit without saving</td></tr>
        <tr><td><code>dd</code></td><td>Command</td><td>Delete current line</td></tr>
        <tr><td><code>yy</code> / <code>p</code></td><td>Command</td><td>Copy line / paste</td></tr>
        <tr><td><code>/pattern</code></td><td>Command</td><td>Search forward</td></tr>
      </tbody></table></div>
      <p><strong>Example:</strong> <code>vi notes.txt</code> → <code>i</code> → type text → <code>Esc</code> → <code>:wq</code> → save and exit.</p>
      <div class="revision-strip"><strong>Exam line:</strong> vi modes = command, insert, ex/colon. i/a/o insert; Esc normal; :w save, :q quit, :wq save+quit.</div>
    `,
    keywords: ["vi editor", "command mode", "insert mode", "ex mode", "Esc", ":wq", "dd", "yy", "search"],
    revision: "vi has command, insert, ex modes. i/a/o insert; Esc command; :w/:q/:wq save/quit. dd delete, yy copy, p paste.",
    variation: "May ask only modes or commands to save/quit."
  },
  {
    id: "imp-shell-variables",
    section: "important",
    module: "II",
    topic: "Shell Scripting",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: user-defined variables and system variables",
    question: "Explain shell variables: user-defined and system variables, with examples.",
    answer: `
      <h4>User-defined variables</h4>
      <p>Script/terminal me khud banaye gaye variables. Assignment me spaces nahi hote:</p>
      <pre><code>name="Riya"
age=20
echo "$name is $age years old"</code></pre>
      <p><code>export name</code> variable ko child processes ke environment me available kar deta hai. <code>readonly name</code> change hone se rokta hai. <code>unset name</code> remove karta hai.</p>
      <h4>System / environment variables</h4>
      <div class="table-wrap"><table><thead><tr><th>Variable</th><th>Meaning</th></tr></thead><tbody>
        <tr><td><code>$HOME</code></td><td>User home directory</td></tr>
        <tr><td><code>$PATH</code></td><td>Command search directories</td></tr>
        <tr><td><code>$USER</code></td><td>Current username</td></tr>
        <tr><td><code>$SHELL</code></td><td>Login shell path</td></tr>
        <tr><td><code>$PWD</code></td><td>Current working directory</td></tr>
        <tr><td><code>$?</code></td><td>Last command exit status (0 = success)</td></tr>
        <tr><td><code>$$</code></td><td>Current shell PID</td></tr>
        <tr><td><code>$#</code></td><td>Number of script arguments</td></tr>
        <tr><td><code>$0</code>, <code>$1</code></td><td>Script name, first argument</td></tr>
      </tbody></table></div>
      <p><strong>Quoting:</strong> double quotes variables expand karte hain; single quotes literal string rakhte hain. Example: <code>echo "$HOME"</code> vs <code>echo '$HOME'</code>. Command substitution <code>$(date)</code> output ko value bana deta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> User variable: name=value; access $name; export for environment. System: HOME, PATH, USER, SHELL, PWD, $?, $$, $#, $0/$1. Quotes matter.</div>
    `,
    keywords: ["shell variables", "user-defined variable", "environment variable", "export", "HOME", "PATH", "SHELL", "exit status", "positional parameters"],
    revision: "name=value, access $name, export to child. System: HOME/PATH/USER/SHELL/PWD/$?/$$/$#/$1. Double quotes expand, single quotes literal.",
    variation: "May ask a script using $1 and $# or difference between $? and $$."
  },
  {
    id: "imp-pipes-filters",
    section: "important",
    module: "II",
    topic: "Shell",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: pipes and filters; shell commands",
    question: "Explain pipes and filters with examples.",
    answer: `
      <p><strong>Pipe (<code>|</code>)</strong> ek command ke standard output ko next command ke standard input se connect karta hai. Isse temporary files ke bina chhote commands ko chain kiya ja sakta hai.</p>
      <pre><code>ps aux | grep firefox
cat marks.txt | sort -k2 -n | head</code></pre>
      <p><strong>Filter</strong> aisa command hai jo input read karta hai, transform karta hai aur output deta hai. Common filters: <code>grep</code>, <code>sort</code>, <code>cut</code>, <code>tr</code>, <code>uniq</code>, <code>sed</code>, <code>awk</code>, <code>head</code>, <code>tail</code>, <code>wc</code>.</p>
      <h4>Pipe vs redirection</h4>
      <div class="table-wrap"><table><thead><tr><th>Operator</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
        <tr><td><code>|</code></td><td>Output → next command input</td><td><code>ls | wc -l</code></td></tr>
        <tr><td><code>&gt;</code></td><td>Output → file (overwrite)</td><td><code>ls &gt; files.txt</code></td></tr>
        <tr><td><code>&gt;&gt;</code></td><td>Output → file (append)</td><td><code>date &gt;&gt; log.txt</code></td></tr>
        <tr><td><code>&lt;</code></td><td>File → command input</td><td><code>wc -l &lt; data.txt</code></td></tr>
      </tbody></table></div>
      <p><strong>Useful examples:</strong> <code>ls -l | grep ".txt"</code>; <code>cut -d: -f1 /etc/passwd | sort | uniq</code>; <code>du -ah | sort -rh | head</code>.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Pipe connects stdout → stdin; filter transforms stream. Redirection connects to files. Common filters: grep, sort, cut, tr, uniq, wc, head/tail.</div>
    `,
    keywords: ["pipe", "filter", "stdin", "stdout", "redirection", "grep", "sort", "cut", "uniq", "head", "tail"],
    revision: "Pipe | connects commands; filter transforms input to output. Redirection >/>>/< uses files. grep/sort/cut/tr/uniq are filters.",
    variation: "May ask a pipeline to count files or find a process."
  },
  {
    id: "imp-text-tools",
    section: "important",
    module: "II",
    topic: "Shell Text Tools",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: cut, paste, join, tr, uniq, grep",
    question: "Explain grep, cut, paste, join, tr and uniq with simple examples.",
    answer: `
      <div class="table-wrap"><table><thead><tr><th>Command</th><th>Purpose</th><th>Example</th></tr></thead><tbody>
        <tr><td><code>grep</code></td><td>Pattern matching lines</td><td><code>grep -n "error" log.txt</code></td></tr>
        <tr><td><code>cut</code></td><td>Select columns/characters</td><td><code>cut -d: -f1 /etc/passwd</code></td></tr>
        <tr><td><code>paste</code></td><td>Files ko side-by-side combine karna</td><td><code>paste names.txt marks.txt</code></td></tr>
        <tr><td><code>join</code></td><td>Common field par two sorted files join karna</td><td><code>join ids.txt names.txt</code></td></tr>
        <tr><td><code>tr</code></td><td>Characters translate/delete</td><td><code>tr 'a-z' 'A-Z' &lt; file.txt</code></td></tr>
        <tr><td><code>uniq</code></td><td>Adjacent duplicate lines remove/count</td><td><code>sort file.txt | uniq -c</code></td></tr>
      </tbody></table></div>
      <h4>Important points</h4>
      <ul>
        <li><code>grep -i</code> case-insensitive, <code>-v</code> invert, <code>-n</code> line numbers, <code>-r</code> recursive.</li>
        <li><code>cut -d</code> delimiter, <code>-f</code> field; <code>cut -c1-10</code> characters.</li>
        <li><code>paste</code> default tab separator; <code>-d</code> custom delimiter.</li>
        <li><code>join</code> expects sorted files on the join field; default first field.</li>
        <li><code>tr</code> stdin se read karta hai; file input ke liye <code>&lt;</code> ya pipe.</li>
        <li><code>uniq</code> only adjacent duplicates detect karta hai, isliye pehle <code>sort</code> karna zaroori hai.</li>
      </ul>
      <pre><code>grep "pass" students.txt
cut -d, -f2 marks.csv
sort marks.txt | uniq -c</code></pre>
      <div class="revision-strip"><strong>Exam line:</strong> grep finds; cut selects columns; paste joins side-by-side; join joins on key; tr translates chars; uniq handles adjacent duplicates (sort first).</div>
    `,
    keywords: ["grep", "cut", "paste", "join", "tr", "uniq", "delimiter", "field", "sort"],
    revision: "grep search lines, cut select fields, paste side-by-side, join on common key (sorted), tr translate characters, uniq remove/count adjacent duplicates.",
    variation: "May ask a pipeline combining grep and sort/uniq, or second-column sort."
  },
  {
    id: "imp-shell-loops-functions",
    section: "important",
    module: "II",
    topic: "Shell Scripting",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: if-else, switch/case, loops, functions",
    question: "Explain shell control structures: if-else, case, for, while, until and functions, with examples.",
    answer: `
      <h4>if-else</h4>
      <pre><code>if [ "$marks" -ge 40 ]; then
    echo "Pass"
else
    echo "Fail"
fi</code></pre>
      <p>Condition test <code>[ ]</code> me spaces zaroori hain. Numeric compare: <code>-eq, -ne, -gt, -lt, -ge, -le</code>; strings: <code>=</code>, <code>!=</code>.</p>
      <h4>case (switch)</h4>
      <pre><code>case "$choice" in
  1) echo "Start" ;;
  2) echo "Stop" ;;
  *) echo "Invalid" ;;
esac</code></pre>
      <h4>Loops</h4>
      <pre><code>for i in 1 2 3; do echo "$i"; done
while [ "$n" -gt 0 ]; do n=$((n-1)); done
until [ "$n" -eq 0 ]; do n=$((n-1)); done</code></pre>
      <ul><li><strong>for:</strong> list/range ke elements par iterate.</li><li><strong>while:</strong> condition true hone tak loop.</li><li><strong>until:</strong> condition false hone tak loop.</li><li><strong>break/continue:</strong> loop exit/skip.</li></ul>
      <h4>Functions</h4>
      <pre><code>greet() {
    echo "Hello, $1"
}
greet "Riya"</code></pre>
      <p>Function arguments <code>$1, $2</code> se milte hain; <code>return</code> exit status (0–255) deta hai. Output capture karne ke liye command substitution use karo.</p>
      <div class="revision-strip"><strong>Exam line:</strong> if/else conditions, case for multi-branch, for/while/until loops, functions with $1 args. Test brackets me spacing aur quoting important.</div>
    `,
    keywords: ["if-else", "case", "for loop", "while", "until", "function", "break", "continue", "shell script"],
    revision: "Shell control: if/else, case, for, while, until. Functions name() { ... }; args $1/$2; return status. Test brackets need spaces.",
    variation: "May ask a script for factorial, even/odd, or menu using case."
  },
  {
    id: "imp-shell-script-basics",
    section: "important",
    module: "II",
    topic: "Shell Scripting",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: writing and executing shell scripts",
    question: "How do you write and execute a shell script? Explain the basic structure.",
    answer: `
      <h4>Steps</h4>
      <ol>
        <li>Editor me script file banao: <code>vi hello.sh</code>.</li>
        <li>First line me shebang likho: <code>#!/bin/bash</code>.</li>
        <li>Commands, variables aur comments add karo.</li>
        <li>Execute permission do: <code>chmod +x hello.sh</code>.</li>
        <li>Run karo: <code>./hello.sh</code> ya <code>bash hello.sh</code>.</li>
      </ol>
      <pre><code>#!/bin/bash
# simple greeting script
name="$1"
if [ -z "$name" ]; then
    echo "Usage: $0 name"
    exit 1
fi
echo "Hello, $name"
date</code></pre>
      <h4>Key concepts</h4>
      <ul>
        <li><strong>Shebang:</strong> interpreter path; script ka pehla line.</li>
        <li><strong>Variables:</strong> <code>name=value</code>; access <code>$name</code>.</li>
        <li><strong>Positional parameters:</strong> <code>$0</code> script name, <code>$1</code> first argument, <code>$#</code> count.</li>
        <li><strong>Exit status:</strong> <code>$?</code> 0 success, non-zero failure; <code>exit 1</code> error code.</li>
        <li><strong>Comments:</strong> <code>#</code> se shuru.</li>
        <li><strong>Quoting:</strong> <code>"$var"</code> spaces preserve karta hai; <code>'$var'</code> literal.</li>
      </ul>
      <p><strong>Run methods:</strong> <code>./script.sh</code> (execute bit needed), <code>bash script.sh</code> (explicit interpreter), <code>sh script.sh</code>. Agar script current directory me hai to <code>./</code> likhna zaroori hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> #!/bin/bash → save → chmod +x → ./script.sh. Use $1/$#/$?; quote variables; comments with #.</div>
    `,
    keywords: ["shell script", "shebang", "chmod +x", "positional parameters", "exit status", "variable", "quoting"],
    revision: "Script: shebang, commands, chmod +x, ./script. Args $0/$1/$#, status $?. Quote variables and check usage.",
    variation: "May ask a script with arguments, error handling, or file existence check."
  },
  {
    id: "imp-reader-writer",
    section: "important",
    module: "I",
    topic: "Classical Synchronization",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q4",
    question: "Explain the Reader-Writer problem and give a semaphore solution. Is it deadlock-free?",
    answer: `
      <p><strong>Reader-Writer problem:</strong> shared database/file ko multiple readers simultaneously read kar sakte hain, lekin writer ko exclusive access chahiye. Reader aur writer ek saath access nahi kar sakte. Writers ko readers ke saath aur doosre writers ke saath conflict hota hai.</p>
      <h4>Reader-preference semaphore solution</h4>
      <pre><code>semaphore mutex = 1;   // protects read_count
semaphore wrt = 1;     // writer / first-reader exclusion
int read_count = 0;

Reader:
wait(mutex);
read_count++;
if (read_count == 1)
    wait(wrt);        // first reader locks out writers
signal(mutex);
read data;
wait(mutex);
read_count--;
if (read_count == 0)
    signal(wrt);      // last reader releases writer lock
signal(mutex);

Writer:
wait(wrt);
write data;
signal(wrt);</code></pre>
      <p><strong>Deadlock-free?</strong> Haan, basic solution deadlock-free hai: locks fixed order me acquire/release hote hain aur reader <code>wrt</code> ko hold karke doosre semaphore ka wait nahi karta. Lekin <strong>writer starvation</strong> possible hai — readers continuously arrive karte rahein to writer indefinitely wait kar sakta hai.</p>
      <h4>Writer-preference / fair solution</h4>
      <p>Ek additional turnstile semaphore use karke new readers ko writers ke pending hone par rok sakte hain; ya FIFO queue/arbitrator use karo. Isse fairness improve hoti hai but code complex hota hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Readers share; writer exclusive. mutex protects read_count; first reader locks wrt, last reader releases. Deadlock-free but reader-preference can starve writers.</div>
    `,
    keywords: ["Reader-Writer", "read_count", "mutex", "wrt", "semaphore", "writer starvation", "fairness", "shared database"],
    revision: "Readers shared, writer exclusive. First reader locks wrt, last unlocks; mutex protects read_count. Deadlock-free but writers can starve.",
    variation: "May ask writer-preference or whether the solution is starvation-free."
  },
  {
    id: "imp-page-replacement-comparison",
    section: "important",
    module: "I",
    topic: "Page Replacement",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2"],
    sourceDetail: "Assignment 2 Q20",
    question: "Compare FIFO, LRU and Optimal page-replacement algorithms.",
    answer: `
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>FIFO</th><th>LRU</th><th>Optimal</th></tr></thead><tbody>
        <tr><td>Victim</td><td>Oldest loaded page</td><td>Least recently used page</td><td>Page needed farthest in future</td></tr>
        <tr><td>Implementation</td><td>Queue, simple</td><td>Stack/counters/reference bits</td><td>Requires future reference knowledge</td></tr>
        <tr><td>Belady's anomaly</td><td>Possible</td><td>No (stack algorithm)</td><td>No</td></tr>
        <tr><td>Performance</td><td>Can be poor</td><td>Generally good</td><td>Best possible (minimum faults)</td></tr>
        <tr><td>Practical use</td><td>Simple systems/teaching</td><td>Approximations used in real OS</td><td>Benchmark only; impossible online</td></tr>
      </tbody></table></div>
      <p><strong>Belady's anomaly:</strong> FIFO me frames badhane par page faults badh sakte hain. LRU/OPT stack algorithms hain, isliye anomaly nahi hoti. Optimal future knowledge use karta hai, isliye real system me implement nahi ho sakta; comparison benchmark ke liye useful hai.</p>
      <p><strong>Practical note:</strong> Real OS approximate LRU use karte hain — reference bit, second-chance/clock, aging. Fault count reference string aur frame count par depend karta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> FIFO oldest; LRU least recent; Optimal farthest future. Optimal minimum faults but impossible; FIFO can suffer Belady's anomaly.</div>
    `,
    keywords: ["FIFO", "LRU", "Optimal", "page replacement", "Belady's anomaly", "stack algorithm", "reference bit", "page fault"],
    revision: "FIFO oldest, Belady possible; LRU least recent, no Belady; Optimal farthest future, minimum faults but impossible online.",
    variation: "May ask Belady's anomaly, implementation, or a numerical comparison."
  },
  {
    id: "imp-fcfs-sstf-compare",
    section: "important",
    module: "II",
    topic: "Disk Scheduling",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2", "D"],
    sourceDetail: "Assignment 2 Q23; End 2025-26 Q6",
    question: "Compare FCFS and SSTF disk-scheduling algorithms with advantages and disadvantages.",
    answer: `
      <h4>FCFS</h4>
      <p>Requests queue order me serve hoti hain. Implementation simple and fair; starvation nahi hoti. Lekin head random movements karta hai, isliye total seek time zyada ho sakta hai.</p>
      <h4>SSTF</h4>
      <p>Har step par current head ke nearest request ko service kiya jata hai. Average seek time FCFS se better hota hai. Lekin far requests indefinitely starve ho sakti hain; nearest search overhead bhi hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>FCFS</th><th>SSTF</th></tr></thead><tbody>
        <tr><td>Order</td><td>Arrival/queue order</td><td>Nearest request first</td></tr>
        <tr><td>Seek time</td><td>Usually high</td><td>Usually lower</td></tr>
        <tr><td>Fairness</td><td>Fair; no starvation</td><td>Unfair; starvation possible</td></tr>
        <tr><td>Implementation</td><td>Very simple</td><td>Needs nearest search/queue</td></tr>
        <tr><td>Example</td><td>Simple OS/light load</td><td>Performance-sensitive disk systems</td></tr>
      </tbody></table></div>
      <p><strong>Exam tip:</strong> Numerical me FCFS ke liye queue order kabhi change mat karo; SSTF me har step par nearest pending request choose karo aur sequence clearly likho.</p>
      <div class="revision-strip"><strong>Exam line:</strong> FCFS fair/simple but high seek; SSTF lower seek but starvation. Both need total |current−next|.</div>
    `,
    keywords: ["FCFS", "SSTF", "seek time", "starvation", "disk scheduling", "head movement", "fairness"],
    revision: "FCFS queue order, fair, simple, high seek. SSTF nearest first, lower seek, starvation possible. Both sum absolute head movements.",
    variation: "Could ask a numerical or which algorithm is fairer."
  },
  {
    id: "imp-scan-look-compare",
    section: "important",
    module: "II",
    topic: "Disk Scheduling",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["AS2", "B"],
    sourceDetail: "Assignment 2 Q24; End 2024-25 Q11",
    question: "Compare SCAN vs C-SCAN and LOOK vs C-LOOK.",
    answer: `
      <h4>SCAN vs C-SCAN</h4>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>SCAN</th><th>C-SCAN</th></tr></thead><tbody>
        <tr><td>Movement</td><td>Boundary tak service, phir reverse</td><td>Boundary tak service, other end par jump, same direction continue</td></tr>
        <tr><td>Return service</td><td>Haan, reverse direction me requests serve hoti hain</td><td>Nahi; return jump par service nahi</td></tr>
        <tr><td>Fairness</td><td>Middle cylinders better, ends wait</td><td>More uniform wait</td></tr>
        <tr><td>Head movement</td><td>Usually lower</td><td>Return jump extra</td></tr>
        <tr><td>Also called</td><td>Elevator</td><td>Circular SCAN</td></tr>
      </tbody></table></div>
      <h4>LOOK vs C-LOOK</h4>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>LOOK</th><th>C-LOOK</th></tr></thead><tbody>
        <tr><td>Boundary</td><td>Last request tak, disk end tak nahi</td><td>Last request tak</td></tr>
        <tr><td>After end</td><td>Reverse</td><td>Lowest request par jump</td></tr>
        <tr><td>Service on return</td><td>Haan</td><td>Nahi; same direction continue</td></tr>
        <tr><td>Efficiency</td><td>Boundary travel avoid</td><td>Full return avoid, but jump counted</td></tr>
      </tbody></table></div>
      <p><strong>Key:</strong> SCAN/C-SCAN disk ke physical boundaries (0/199) tak jaate hain; LOOK/C-LOOK sirf last request tak. C-SCAN/C-LOOK me jump head movement me count karna hai unless your class explicitly says otherwise.</p>
      <div class="revision-strip"><strong>Exam line:</strong> SCAN goes to boundary and reverses; C-SCAN jumps back. LOOK stops at last request and reverses; C-LOOK jumps to lowest request. Circular variants give more uniform wait.</div>
    `,
    keywords: ["SCAN", "C-SCAN", "LOOK", "C-LOOK", "elevator", "boundary", "return jump", "fairness", "head movement"],
    revision: "SCAN boundary + reverse; C-SCAN boundary + jump; LOOK last request + reverse; C-LOOK last request + jump to lowest. Circular = uniform wait.",
    variation: "May ask a numerical or simply differences/advantages."
  },
  {
    id: "imp-memory-relocation",
    section: "important",
    module: "I",
    topic: "Memory Management",
    priority: 2,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: memory allocation, relocation, protection, sharing",
    question: "Explain memory relocation, protection and sharing.",
    answer: `
      <h4>Relocation</h4>
      <p>Program compile time par nahi jaanta ki wo RAM me kahan load hoga. <strong>Relocation</strong> logical addresses ko run-time physical addresses me badalta hai. Base register + logical address se physical address banta hai; MMU/paging hardware ise handle karta hai. Dynamic relocation se process ko memory me move kiya ja sakta hai (compaction).</p>
      <h4>Protection</h4>
      <p>Ek process doosre process ki memory access na kare. <strong>Limit register</strong> valid range define karta hai; base/limit check ya page-table permission bits access control karte hain. Read-only code pages, no-execute bits aur user/kernel mode separation protection ke examples hain.</p>
      <h4>Sharing</h4>
      <p>Common code/libraries aur read-only data ko multiple processes ke page tables me same physical frames par map kiya ja sakta hai. Private data ke liye <strong>copy-on-write</strong> use hota hai: jab tak write na ho, pages shared; write par private copy ban jati hai. Sharing se memory bachti hai, but protection aur synchronization maintain karna zaroori hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Concept</th><th>Goal</th><th>Mechanism</th></tr></thead><tbody>
        <tr><td>Relocation</td><td>Run-time address mapping</td><td>Base register, MMU, page table</td></tr>
        <tr><td>Protection</td><td>Illegal access prevent</td><td>Limit, permission bits, modes</td></tr>
        <tr><td>Sharing</td><td>Memory-efficient common data</td><td>Shared pages, copy-on-write</td></tr>
      </tbody></table></div>
      <div class="revision-strip"><strong>Exam line:</strong> Relocation maps logical→physical; protection checks range/permissions; sharing maps common pages read-only, copy-on-write for private writes.</div>
    `,
    keywords: ["relocation", "protection", "sharing", "base register", "limit register", "MMU", "copy-on-write", "permission bits"],
    revision: "Relocation = run-time logical→physical; protection = base/limit/permission; sharing = common pages/copy-on-write. MMU handles mapping.",
    variation: "Could ask why relocation is needed or how copy-on-write works."
  },
  {
    id: "imp-process-security",
    section: "important",
    module: "I",
    topic: "Security Issues",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["D"],
    sourceDetail: "Syllabus: process security issues",
    question: "What are the main process security issues in an operating system?",
    answer: `
      <p>Process security ka goal hai ki ek process doosre process ya OS ke data/code ko unauthorized access na kare.</p>
      <h4>Main issues</h4>
      <ul>
        <li><strong>Unauthorized access:</strong> process sensitive files/memory/devices access kar le; permissions/ACL se rokna.</li>
        <li><strong>Buffer overflow:</strong> input bounds check na hone se attacker return address/stack corrupt kar sakta hai; safe languages, bounds checks, ASLR/NX.</li>
        <li><strong>Privilege escalation:</strong> low-privilege process root/admin rights le le; least privilege, capability checks.</li>
        <li><strong>Malicious code:</strong> virus/trojan/worm process ke through system compromise; code signing/antivirus/sandboxing.</li>
        <li><strong>Race conditions and TOCTOU:</strong> check ke baad resource change ho jaye; atomic operations and locking.</li>
        <li><strong>IPC vulnerabilities:</strong> message spoofing, shared memory leaks, insecure sockets; authentication and access control.</li>
        <li><strong>Denial of service:</strong> resource exhaustion; quotas and scheduling limits.</li>
        <li><strong>Insecure temporary files/symlinks:</strong> safe creation and permissions.</li>
      </ul>
      <h4>Defence</h4>
      <p>Authentication, authorization, least privilege, address-space isolation, input validation, sandboxing, audit logs, secure IPC, patching and encryption. Security ko single feature nahi, layered design samjho.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Process security issues: unauthorized access, buffer overflow, privilege escalation, malware, race/TOCTOU, insecure IPC/DoS. Defence: least privilege, isolation, validation, sandboxing, audit.</div>
    `,
    keywords: ["process security", "buffer overflow", "privilege escalation", "least privilege", "sandboxing", "TOCTOU", "IPC security", "isolation"],
    revision: "Process security: unauthorized access, buffer overflow, privilege escalation, malware, races, insecure IPC/DoS. Defend with isolation, least privilege, validation, sandboxing, audit.",
    variation: "May ask buffer overflow or privilege escalation in more detail."
  },
  {
    id: "imp-file-sharing",
    section: "important",
    module: "II",
    topic: "File Systems",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["B"],
    sourceDetail: "Syllabus: file sharing",
    question: "Explain file sharing and the issues involved.",
    answer: `
      <p><strong>File sharing</strong> multiple users/processes ko same file access karne deta hai. Iske liye directory links, network file systems aur permissions chahiye.</p>
      <h4>Mechanisms</h4>
      <ul>
        <li><strong>Hard links:</strong> same inode ke multiple directory entries; file delete tab hoti hai jab last link remove ho.</li>
        <li><strong>Soft/symbolic links:</strong> path name rakhta hai; target delete hone par link broken.</li>
        <li><strong>Network sharing:</strong> NFS/SMB; remote file access, caching, authentication.</li>
      </ul>
      <h4>Issues</h4>
      <ul>
        <li><strong>Access control:</strong> kaun read/write/delete kar sakta hai; ACL/RBAC.</li>
        <li><strong>Consistency semantics:</strong> agar do clients same file edit karein to kaunsa version valid? Session semantics, immutable files, locking.</li>
        <li><strong>Concurrent updates:</strong> lost update/race; file locks (advisory/mandatory) or transactions.</li>
        <li><strong>Security:</strong> remote authentication, encryption, link following, permission leaks.</li>
        <li><strong>Failure handling:</strong> network failure/cache staleness, atomic updates.</li>
      </ul>
      <p><strong>Example:</strong> Shared project folder me members read/write kar sakte hain; ACL group permissions deta hai, aur version control/locks concurrent edits manage karte hain.</p>
      <div class="revision-strip"><strong>Exam line:</strong> File sharing uses links/network FS; issues are access control, consistency, locking/concurrent updates, security and failure handling.</div>
    `,
    keywords: ["file sharing", "hard link", "soft link", "NFS", "SMB", "consistency", "file locking", "ACL", "remote access"],
    revision: "Sharing via hard/soft links or network FS. Issues: permissions, consistency semantics, concurrent updates/locks, security, failures.",
    variation: "May ask hard vs soft links or consistency semantics."
  },
  {
    id: "imp-io-devices",
    section: "important",
    module: "II",
    topic: "I/O Management",
    priority: 3,
    type: "theory",
    marks: null,
    sources: ["D"],
    sourceDetail: "Syllabus: I/O devices and I/O subsystem",
    question: "Explain block and character I/O devices with examples.",
    answer: `
      <p>I/O devices ko unke data-transfer unit ke basis par classify kiya ja sakta hai.</p>
      <h4>Block devices</h4>
      <p>Fixed-size blocks me data read/write karte hain; random access possible hota hai. Disk, SSD, USB storage examples hain. Block devices par file system mount hota hai; caching/buffering aur scheduling important hai.</p>
      <h4>Character devices</h4>
      <p>Byte/character stream transfer karte hain; usually sequential. Keyboard, mouse, serial port, printer examples hain. Random block addressing nahi hoti; interrupt/line discipline aur buffering important hai.</p>
      <div class="table-wrap"><table><thead><tr><th>Basis</th><th>Block Device</th><th>Character Device</th></tr></thead><tbody>
        <tr><td>Unit</td><td>Fixed-size blocks</td><td>Bytes/characters</td></tr>
        <tr><td>Access</td><td>Random/seekable</td><td>Usually sequential</td></tr>
        <tr><td>Examples</td><td>Disk, SSD, USB drive</td><td>Keyboard, serial, printer</td></tr>
        <tr><td>Typical use</td><td>File system, database</td><td>Streams, terminals</td></tr>
      </tbody></table></div>
      <p><strong>Note:</strong> Network devices ko sometimes separate class maana jata hai; OS unhe socket interface se manage karta hai. Device controller hardware handle karta hai, device driver OS ko interface deta hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Block = fixed blocks, random access, disk/SSD. Character = byte stream, sequential, keyboard/serial. Controller + driver interface.</div>
    `,
    keywords: ["block device", "character device", "device controller", "device driver", "random access", "stream", "disk", "keyboard"],
    revision: "Block devices: fixed blocks, random access (disk/SSD). Character devices: byte streams, sequential (keyboard/serial). Driver hides controller details.",
    variation: "May ask examples, or how OS hides device differences."
  },
  {
    id: "pred-thrashing",
    section: "predicted",
    module: "I",
    topic: "Virtual Memory",
    priority: 2,
    type: "theory",
    marks: null,
    sources: [],
    sourceDetail: "Prediction based on syllabus topic “Thrashing” (not an actual supplied PYQ)",
    question: "PREDICTED: What is thrashing? Explain its causes and how an operating system can control it.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Ye actual supplied PYQ nahi hai. Syllabus me “Thrashing” explicitly hai, isliye short/long answer aa sakta hai.</div>
      <p><strong>Thrashing</strong> aisi condition hai jisme process ke paas sufficient frames nahi hote, wo continuously page faults karta hai, aur OS zyada time paging me waste karta hai. CPU utilisation gir jati hai, though disk bahut busy rehti hai.</p>
      <h4>Causes</h4>
      <ul>
        <li>Degree of multiprogramming bahut high; har process ke working set ke liye enough frames nahi.</li>
        <li>Working set memory se bada; pages repeatedly evict/load ho rahe hain.</li>
        <li>Poor page-replacement decision; global replacement doosre processes ke pages bhi chheen leta hai.</li>
        <li>Program ka poor locality behaviour.</li>
      </ul>
      <h4>Symptoms</h4>
      <p>High page-fault rate, low CPU utilisation, high disk I/O, processes ka slow progress. OS agar CPU utilisation dekhkar aur processes admit kare to thrashing aur badh sakti hai.</p>
      <h4>Control / solutions</h4>
      <ol>
        <li><strong>Working-set model:</strong> recent Δ references me use hue pages ka set track karo; har process ko working set ke barabar frames do.</li>
        <li><strong>Page-Fault Frequency (PFF):</strong> fault rate upper/lower threshold ke bahar jaye to frames badhao/kam karo.</li>
        <li><strong>Reduce degree of multiprogramming:</strong> kuch processes suspend/swap karo.</li>
        <li><strong>Local replacement:</strong> process apne frames me hi replace kare, doosron ke pages na chhine.</li>
        <li><strong>More RAM / better locality / an appropriately tuned page size:</strong> practical improvements.</li>
      </ol>
      <p><strong>Conclusion:</strong> Thrashing performance collapse hai; working-set/PFF se OS ensure karta hai ki har active process ke paas minimum required frames hon.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Thrashing = excessive paging, low CPU utilisation. Causes: too many processes/insufficient frames. Fix: working set, PFF, reduce multiprogramming, local replacement.</div>
    `,
    keywords: ["thrashing", "page fault", "working set", "page-fault frequency", "degree of multiprogramming", "locality", "CPU utilisation"],
    revision: "Thrashing: high paging, low CPU use. Fix with working-set model, PFF, fewer processes, local replacement, more RAM.",
    variation: "May ask symptoms, working-set model, or why increasing multiprogramming can worsen thrashing."
  },
  {
    id: "pred-raid",
    section: "predicted",
    module: "II",
    topic: "RAID",
    priority: 2,
    type: "theory",
    marks: null,
    sources: [],
    sourceDetail: "Prediction based on syllabus topic “RAID” (not an actual supplied PYQ)",
    question: "PREDICTED: Explain RAID and common RAID levels 0, 1, 5, 6 and 10.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> RAID syllabus me hai but supplied papers me directly nahi aaya. Definition + levels + trade-off prepare karo.</div>
      <p><strong>RAID (Redundant Array of Independent Disks)</strong> multiple physical disks ko logical storage me combine karta hai. Goals: performance, capacity, reliability. RAID backup nahi hai; accidental deletion/ransomware se protect nahi karta.</p>
      <div class="table-wrap"><table><thead><tr><th>Level</th><th>Technique</th><th>Fault tolerance</th><th>Key trade-off</th></tr></thead><tbody>
        <tr><td>RAID 0</td><td>Striping (no parity/mirror)</td><td>None; one disk fails → data loss</td><td>Best speed/capacity, no redundancy</td></tr>
        <tr><td>RAID 1</td><td>Mirroring</td><td>One disk failure per mirror pair</td><td>Reliable; 50% usable capacity</td></tr>
        <tr><td>RAID 5</td><td>Striping + distributed parity</td><td>One disk failure</td><td>Good balance; rebuild overhead</td></tr>
        <tr><td>RAID 6</td><td>Striping + double parity</td><td>Two disk failures</td><td>Higher safety; more parity overhead</td></tr>
        <tr><td>RAID 10</td><td>Mirror + stripe (1+0)</td><td>Depends on mirror layout; often one per mirror</td><td>Fast + reliable; expensive</td></tr>
      </tbody></table></div>
      <p><strong>RAID 5 example:</strong> 4 data disks + 1 parity disk (or distributed parity). If one disk fails, missing block ko parity aur remaining data blocks se reconstruct kiya ja sakta hai. Write performance parity calculation ki wajah se affected hoti hai; rebuild time me second failure risk hota hai.</p>
      <p><strong>RAID 10:</strong> Data mirror karke stripe kiya jata hai; read performance good, write penalty mirroring ki wajah se, capacity cost high. Databases/high-I/O systems me common.</p>
      <div class="revision-strip"><strong>Exam line:</strong> RAID 0 stripe (speed, no safety); 1 mirror; 5 one-parity (one failure); 6 double parity (two failures); 10 mirror+stripe. RAID ≠ backup.</div>
    `,
    keywords: ["RAID", "striping", "mirroring", "parity", "RAID 0", "RAID 1", "RAID 5", "RAID 6", "RAID 10", "fault tolerance"],
    revision: "RAID combines disks. 0 striping/no redundancy; 1 mirror; 5 one parity; 6 two parities; 10 mirror+stripe. RAID is not a backup.",
    variation: "May ask RAID 5 reconstruction, which level for a database, or advantages/disadvantages."
  },
  {
    id: "pred-deadlock-detection-recovery",
    section: "predicted",
    module: "I",
    topic: "Deadlock",
    priority: 2,
    type: "theory",
    marks: null,
    sources: [],
    sourceDetail: "Prediction based on syllabus topics “Deadlock Detection” and “Recovery from Deadlock”",
    question: "PREDICTED: Explain deadlock detection and recovery. How is a wait-for graph used?",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Four conditions and prevention are repeated PYQs; detection/recovery syllabus me hai but direct paper me nahi aaya. Ye complementary long-answer topic hai.</div>
      <p><strong>Deadlock detection</strong> me OS periodically check karta hai ki deadlock exist karta hai ya nahi. Prevention/avoidance se different, detection resource allocation ko pehle se restrict nahi karta.</p>
      <h4>Wait-for graph</h4>
      <p>Har process ek node hai. Edge <code>Pi → Pj</code> ka matlab Pi, Pj ke held resource ka wait kar raha hai. Single instance per resource ke liye deadlock detect karna = graph me <strong>cycle</strong> dhoondhna. Multiple instances ke liye resource-allocation graph par banker-like detection algorithm chalta hai.</p>
      <h4>Detection algorithm (multiple instances)</h4>
      <ol>
        <li>Available resources aur Allocation/Request matrices lo.</li>
        <li>Work = Available; Finish[i] = false for processes with no allocation (or treat as finished).</li>
        <li>Find unfinished i such that Request[i] ≤ Work; Work += Allocation[i]; Finish[i] = true.</li>
        <li>Repeat. Jo processes unfinished reh gaye, wo deadlocked ho sakte hain.</li>
      </ol>
      <h4>Recovery</h4>
      <ul>
        <li><strong>Process termination:</strong> deadlocked processes ko abort karo — all at once or one-by-one until cycle breaks. Cost: lost work.</li>
        <li><strong>Resource preemption:</strong> resource kisi process se chheeno aur doosre ko do; victim selection, rollback aur starvation handling chahiye.</li>
        <li><strong>Rollback/checkpoint:</strong> process ko safe checkpoint par restore karo.</li>
      </ul>
      <p><strong>Trade-off:</strong> Detection frequency aur recovery cost. Detection bahut frequent = overhead; rare = deadlock resources ko hold karega. Kuch systems “ostrich algorithm” follow karte hain (ignore deadlock if rare).</p>
      <div class="revision-strip"><strong>Exam line:</strong> Detection = wait-for graph cycle or Request/Work/Finish algorithm. Recovery = terminate, preempt, rollback. Detection itself does not prevent deadlock.</div>
    `,
    keywords: ["deadlock detection", "wait-for graph", "cycle", "recovery", "process termination", "resource preemption", "rollback", "checkpoint"],
    revision: "Wait-for graph edge Pi→Pj; cycle = deadlock for single instance. Detection algorithm uses Request/Work/Finish. Recovery: terminate, preempt, rollback.",
    variation: "May ask wait-for graph, detection algorithm, or recovery strategies with costs."
  },
  {
    id: "pred-tree-directory",
    section: "predicted",
    module: "II",
    topic: "File Systems",
    priority: 3,
    type: "theory",
    marks: null,
    sources: [],
    sourceDetail: "Prediction based on syllabus “File Directories” (single-level was asked; tree is a likely variation)",
    question: "PREDICTED: Explain a tree-structured directory with absolute and relative paths, advantages and disadvantages.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Single-level directory actual PYQ hai; tree-structured directory syllabus ka natural next variation hai.</div>
      <p><strong>Tree-structured directory</strong> me directories ka hierarchy hota hai: root directory se subdirectories, unke andar files/subdirectories. Har file ka unique path hota hai.</p>
      <div class="state-flow">
        <div class="state-box">/ (root)</div><span class="state-arrow">→</span>
        <div class="state-box">home<small>users</small></div><span class="state-arrow">→</span>
        <div class="state-box">riya<small>project</small></div><span class="state-arrow">→</span>
        <div class="state-box">os_notes.txt</div>
      </div>
      <h4>Paths</h4>
      <ul>
        <li><strong>Absolute path:</strong> root se full path, e.g., <code>/home/riya/os_notes.txt</code>.</li>
        <li><strong>Relative path:</strong> current working directory se path, e.g., <code>project/os_notes.txt</code>.</li>
        <li><code>.</code> current directory, <code>..</code> parent directory.</li>
      </ul>
      <h4>Advantages</h4>
      <ul><li>Logical grouping and organisation.</li><li>Duplicate filenames in different directories allowed.</li><li>Efficient search and path-based access.</li><li>Scales better than single-level directory.</li></ul>
      <h4>Disadvantages</h4>
      <ul><li>Deep paths cumbersome.</li><li>Sharing across branches needs links/acyclic graph.</li><li>Directory traversal/management overhead.</li><li>User must understand path semantics.</li></ul>
      <p><strong>Operations:</strong> create/delete directory, list contents, rename, change directory, create files, traverse path.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Tree = root + hierarchy; unique path. Absolute from root, relative from current. Good grouping/scaling; sharing needs links.</div>
    `,
    keywords: ["tree directory", "root", "absolute path", "relative path", "subdirectory", "path traversal", "file sharing", "links"],
    revision: "Tree directory: hierarchy from root, unique paths. Absolute starts at /, relative at current dir. Good organisation/scaling; sharing needs links.",
    variation: "May ask absolute vs relative paths, directory operations, or compare with acyclic graph."
  },
  {
    id: "pred-shell-script-sum",
    section: "predicted",
    module: "II",
    topic: "Shell Scripting",
    priority: 3,
    type: "theory",
    marks: null,
    sources: [],
    sourceDetail: "Prediction / application-based shell-script question",
    question: "PREDICTED: Write a shell script to find the sum of digits of a user-entered number and check whether the sum is even or odd.",
    answer: `
      <div class="callout callout-warning"><strong>Prediction:</strong> Shell scripting actual PYQ me reverse-digits aaya tha. Sum-of-digits + even/odd is a reasonable application variation.</div>
      <pre><code>#!/bin/bash

read -p "Enter a number: " n
sum=0

while [ "$n" -gt 0 ]
do
    digit=$((n % 10))
    sum=$((sum + digit))
    n=$((n / 10))
done

echo "Sum of digits = $sum"

if [ $((sum % 2)) -eq 0 ]; then
    echo "The sum is even"
else
    echo "The sum is odd"
fi</code></pre>
      <h4>Working</h4>
      <ul>
        <li><code>n % 10</code> last digit nikaalta hai.</li>
        <li><code>sum + digit</code> sum me add karta hai.</li>
        <li><code>n / 10</code> number ko reduce karta hai.</li>
        <li><code>sum % 2</code> even/odd check karta hai.</li>
      </ul>
      <p><strong>Sample:</strong> Input <code>1234</code> → sum = 1+2+3+4 = 10 → even. Input <code>257</code> → 14 → even. Input <code>123</code> → 6 → even.</p>
      <p><strong>Note:</strong> Input 0 ke liye loop nahi chalega aur sum 0 rahega, jo even hai. Negative input handle karna ho to absolute value le lo; question me usually positive number hota hai.</p>
      <div class="revision-strip"><strong>Exam line:</strong> Sum-of-digits: %10 + /10 loop. Even/odd: modulo 2. Script me shebang, read, while, arithmetic, if-else clearly likho.</div>
    `,
    keywords: ["shell script", "sum of digits", "modulo", "even odd", "while loop", "if-else", "bash"],
    revision: "Use %10 for digit, /10 to reduce, add to sum; then sum%2 for even/odd. Include shebang and read.",
    variation: "Could ask reverse digits, count digits, or palindrome number instead."
  }
];
