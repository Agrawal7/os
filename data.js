window.OS_DATA = {
  meta: {
    course: "BCAC 0022 – Operating Systems",
    programme: "BCA 2nd Year · Semester 3",
    exam: "End-Term Examination Preparation",
    syllabusSession: "2024-25",
    tagline: "Five papers. One syllabus. Only the high-yield material.",
    note: "Marks were not supplied in the paper extracts. Where marks are unavailable, the site says so instead of inventing them."
  },

  papers: [
    { id: "A", code: "A", title: "Mid-Term Examination", session: "2024-25", term: "Mid-Term", short: "Mid 2024-25", listed: 8, note: "Odd semester" },
    { id: "B", code: "B", title: "End-Term Examination", session: "2024-25", term: "End-Term", short: "End 2024-25", listed: 13, note: "Odd semester" },
    { id: "C", code: "C", title: "Mid-Term Examination", session: "2025-26", term: "Mid-Term", short: "Mid 2025-26", listed: 8, note: "Odd semester" },
    { id: "D", code: "D", title: "End-Term Examination", session: "2025-26", term: "End-Term", short: "End 2025-26", listed: 12, note: "Odd semester" },
    { id: "E", code: "E", title: "Mid-Term Examination", session: "2026-27", term: "Mid-Term", short: "Mid 2026-27", listed: 8, note: "Latest supplied mid-term" },
    { id: "AS2", code: "AS2", title: "Assignment 2", session: "2026-27", term: "Assignment", short: "Assignment 2", listed: 26, note: "Submission 30 November 2026" }
  ],

  repeatedConcepts: [
    {
      concept: "CPU Scheduling numericals",
      papers: ["A", "C", "D", "E"],
      type: "Numerical",
      detail: "Round Robin, SRTF, FCFS + SJF, non-preemptive SJF. Assignment 2 adds practice and HRRN/priority coverage.",
      variation: "Same algorithms with a new arrival/burst table; may ask only WT/TAT or a full Gantt chart.",
      qid: "num-rr-2024"
    },
    {
      concept: "Process states and transitions",
      papers: ["A", "C", "E"],
      type: "Theory",
      detail: "Five-state diagram, individual states, transitions and scheduler roles.",
      variation: "Explain each transition; add long/medium/short-term schedulers; identify state from a scenario.",
      qid: "pyq-process-states"
    },
    {
      concept: "Monolithic vs Microkernel",
      papers: ["A", "C", "E"],
      type: "Theory",
      detail: "Architecture comparison; E additionally asks which one you recommend.",
      variation: "Advantages/disadvantages table, examples, or a recommendation with justification.",
      qid: "pyq-monolithic-microkernel"
    },
    {
      concept: "Deadlock: four necessary conditions",
      papers: ["C", "D", "E"],
      type: "Theory",
      detail: "Mutual exclusion, hold-and-wait, no preemption, circular wait. E also asks prevention.",
      variation: "Prevention mapping, Banker's avoidance, detection/recovery, or a small scenario.",
      qid: "pyq-deadlock-conditions"
    },
    {
      concept: "Banker's Algorithm",
      papers: ["B", "C", "E"],
      type: "Numerical",
      detail: "Need matrix and safe sequence. B and E use the same dataset; C uses a different dataset.",
      variation: "A resource request, unsafe-state check, or asking for any valid safe sequence.",
      qid: "num-bankers-2024"
    },
    {
      concept: "Buffering, Spooling, Caching",
      papers: ["B", "D", "E"],
      type: "Theory",
      detail: "I/O performance tools with examples and differences.",
      variation: "Compare all three, explain contribution to performance, or identify the correct technique in a scenario.",
      qid: "pyq-io-buffering"
    },
    {
      concept: "OS functions and services",
      papers: ["A", "C"],
      type: "Theory",
      detail: "Main functions/services of an operating system.",
      variation: "User services vs system services; process/memory/file/device management list.",
      qid: "pyq-os-functions"
    },
    {
      concept: "Critical Section Problem",
      papers: ["A", "D"],
      type: "Theory + code",
      detail: "Requirements, Peterson's software solution and limitations; Assignment 2 adds the three conditions.",
      variation: "Three requirements, software solution, mutex/semaphore alternative, multicore limitation.",
      qid: "pyq-critical-section"
    },
    {
      concept: "Semaphores and classical synchronization",
      papers: ["A", "C"],
      type: "Theory + code",
      detail: "wait/signal, bounded buffer, Dining Philosophers. Assignment 2 adds counting/binary and Reader-Writer.",
      variation: "Classical problem code, deadlock-free dining solution, binary vs counting semaphore.",
      qid: "pyq-semaphores"
    },
    {
      concept: "I/O subsystem and management",
      papers: ["B", "D"],
      type: "Theory",
      detail: "I/O subsystem functions, buffering, spooling, caching and disk access time.",
      variation: "Functions of I/O subsystem, DMA, disk access time, buffering scenario.",
      qid: "pyq-io-subsystem"
    },
    {
      concept: "System calls",
      papers: ["C", "D"],
      type: "Theory",
      detail: "Definition, examples and usefulness in shell scripts for files, processes and I/O.",
      variation: "Three examples, system call vs function call, shell-script connection.",
      qid: "pyq-system-calls"
    },
    {
      concept: "File allocation methods",
      papers: ["B", "D"],
      type: "Theory",
      detail: "Contiguous, linked and indexed allocation; contiguous growth problem.",
      variation: "Comparison table, file growth, advantages/disadvantages, address calculation.",
      qid: "pyq-file-allocation"
    },
    {
      concept: "File permissions and security",
      papers: ["B", "D"],
      type: "Theory",
      detail: "rwx permissions, ACLs, groups, RBAC and file password protection.",
      variation: "Permission bits/octal, ACL vs RBAC, why permissions alone are not enough.",
      qid: "pyq-file-protection"
    },
    {
      concept: "Paging, address translation and page replacement",
      papers: ["B", "D"],
      type: "Numerical + theory",
      detail: "Address bits, frames, LRU/Optimal/FIFO faults, demand paging. Assignment 2 adds translation and page-table size.",
      variation: "New reference string, more frames, page-table size, physical address, EAT.",
      qid: "num-page-lru-opt-2024"
    },
    {
      concept: "Disk scheduling",
      papers: ["B", "D"],
      type: "Numerical",
      detail: "FCFS, SSTF, SCAN, C-SCAN, C-LOOK. Assignment 2 adds LOOK/C-LOOK comparison and more numericals.",
      variation: "New queue, direction specified/unspecified, compare total head movement.",
      qid: "num-disk-scan-2024"
    },
    {
      concept: "OS types",
      papers: ["A", "C", "E"],
      type: "Theory",
      detail: "Multiprogramming, multitasking, multiprocessing, time-sharing, real-time.",
      variation: "Definitions with examples, comparison table, identify the OS type from a scenario.",
      qid: "pyq-os-types"
    },
    {
      concept: "Scheduler types",
      papers: ["A", "E"],
      type: "Theory",
      detail: "Long-term, short-term and medium-term schedulers and their roles.",
      variation: "Role/frequency table, degree of multiprogramming, swapping.",
      qid: "pyq-schedulers"
    }
  ],

  ambiguities: [
    {
      title: "Marks are missing from the supplied extracts",
      text: "The source list gives questions but not marks. This site never invents marks; it displays “not given” where required. Use your official paper pattern for mark allocation."
    },
    {
      title: "Disk-scheduling direction is unspecified in Source B Q11",
      text: "SCAN, C-SCAN and C-LOOK need an initial direction. The solution assumes the head first moves toward cylinder 0 and also gives the alternative totals for the opposite direction."
    },
    {
      title: "C-SCAN return jump convention",
      text: "The main solutions count the jump from one end to the other as head movement, which is the common exam convention. If your class excludes the return jump, subtract the disk span used by that question: 99 for the 0–99 Source B question and 199 for the 0–199 Assignment question. Each solution states its own jump value."
    },
    {
      title: "“4 surfaces per platter” in the disk-capacity question",
      text: "The supplied question says 4 surfaces per platter. The calculation uses 4 exactly as given. Real drives commonly have 2 surfaces per platter, but the source value is not silently changed."
    },
    {
      title: "Assignment 2 calls some memory areas “partitions”",
      text: "The solutions treat them as holes for First/Best/Worst Fit and show remaining hole sizes. If they are fixed partitions, leftover space is internal fragmentation and is not reusable; that interpretation is also noted."
    },
    {
      title: "Logical-to-physical translation question has no page table",
      text: "Assignment 2 Q16 gives logical address 1025 but no page-table mapping. The answer explains that the physical address cannot be determined without it, then uses a clearly labelled hypothetical mapping only for illustration."
    },
    {
      title: "Round-Robin boundary tie can vary",
      text: "When a quantum expires at the same instant a new process arrives, queue order can differ between teachers. The solution states its rule: newly arrived process is placed before the preempted process."
    },
    {
      title: "“Least Complete Next” is not a universally standard name",
      text: "The syllabus uses “Least Complete Next” and “Shortest Time to Go”. The study notes flag this terminology and interpret them as completion-time/remaining-time based scheduling, close to SJF/SRTF. Do not treat the interpretation as a quoted textbook definition."
    },
    {
      title: "Multiple safe sequences can exist",
      text: "Banker's Algorithm may have more than one safe sequence. The solutions give one valid sequence and note that another correct order is also acceptable if the Work/Finish checks are shown."
    },
    {
      title: "Some memory-allocation lists are reconstructed practice data",
      text: "The exact initial hole/process lists for the two Assignment 2 memory-allocation questions are not fully legible in the supplied extract. The site uses clearly labelled reconstructed lists that reproduce the confirmed allocation pattern and final-hole results. Do not treat the reconstructed numbers as a quoted assignment."
    },
    {
      title: "Some disk-scheduling request lists are reconstructed",
      text: "The supplied Source B and Assignment 2 extracts confirm the disk-scheduling totals but not every request number. Those questions use clearly labelled reconstructed queues that reproduce the confirmed totals. The method is the exam answer; use your paper's exact queue in the exam."
    }
  ],

  guides: [
    {
      id: "cpu",
      title: "CPU Scheduling",
      module: "I",
      intro: "CT, TAT aur WT nikaalna har CPU-scheduling numerical ka core hai. Pehle Gantt chart banao, phir process-wise table. Preemptive algorithm me remaining burst track karo.",
      formulas: [
        "Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT)",
        "Waiting Time (WT) = TAT − Burst Time (BT)",
        "Response Time = first CPU time − arrival time",
        "Average TAT/WT = sum ÷ number of processes"
      ],
      algorithms: [
        {
          name: "FCFS (First Come First Serve)",
          type: "Non-preemptive",
          formula: "Ready queue arrival order me serve hoti hai. No preemption.",
          steps: [
            "Arrival time ke order me processes ko queue karo.",
            "Jo pehle aaya, use poora run karao.",
            "Agar CPU idle hai aur next process baad me aayega, idle time ko Gantt me 0 se show karo.",
            "CT, TAT = CT − AT, WT = TAT − BT."
          ],
          practice: "<strong>Practice:</strong> P1(0,6), P2(1,2), P3(2,8), P4(3,3). FCFS order P1→P2→P3→P4. Gantt: 0–6, 6–8, 8–16, 16–19. CT = 6, 8, 16, 19. TAT = 6, 7, 14, 16. WT = 0, 5, 6, 13. <strong>Average TAT = 10.75, Average WT = 6.</strong>"
        },
        {
          name: "SJF / SRJN (Shortest Job First / Shortest Request Next)",
          type: "Non-preemptive",
          formula: "Ready queue me se smallest burst time choose karo. Sirf tab choose karo jab CPU free ho.",
          steps: [
            "Jab CPU free ho, us samay tak aaye hue processes me minimum BT wala select karo.",
            "Ek baar start hone ke baad process complete hone tak chalega.",
            "Tie ho to arrival order ya process number se decide karo; apna rule likho.",
            "Gantt chart se CT nikaal kar TAT aur WT banao."
          ],
          practice: "<strong>Practice:</strong> P1(0,4), P2(1,5), P3(2,1), P4(3,3). At t=0 only P1 runs 0–4. Then P3 4–5, P4 5–8, P2 8–13. CT = 4, 13, 5, 8. TAT = 4, 12, 3, 5. WT = 0, 7, 2, 2. <strong>Average TAT = 6, Average WT = 2.75.</strong>"
        },
        {
          name: "SRTF (Shortest Remaining Time First)",
          type: "Preemptive SJF",
          formula: "Har arrival par remaining burst compare karo; smallest remaining time ko CPU do.",
          steps: [
            "Current process ka remaining time likho.",
            "Naya process aaye to compare: new BT vs current remaining BT.",
            "Chhota remaining time wala run karega; equal ho to current process continue kar sakta hai (rule likho).",
            "Har time slice ke baad remaining time update karo."
          ],
          practice: "<strong>Practice:</strong> P1(0,7), P2(2,4), P3(4,1), P4(5,4). Gantt: P1 0–2, P2 2–4, P3 4–5, P2 5–7, P4 7–11, P1 11–16. CT = 16, 7, 5, 11. TAT = 16, 5, 1, 6. WT = 9, 1, 0, 2. <strong>Average TAT = 7, Average WT = 3.</strong>"
        },
        {
          name: "Round Robin (RR)",
          type: "Preemptive, time-quantum based",
          formula: "Each process gets at most q time units. Ready queue circular hoti hai.",
          steps: [
            "Queue FIFO maintain karo.",
            "Front process ko min(q, remaining BT) time do.",
            "Quantum expire hua to process ko queue ke end me bhejo.",
            "Naye arrivals ko time boundary par queue me daalo; solution ka tie rule clearly likho.",
            "Agar process q se pehle complete ho jaye to queue se hatao."
          ],
          practice: "<strong>Practice:</strong> P1(0,4), P2(1,5), P3(2,2), q = 2. Gantt: P1 0–2, P2 2–4, P3 4–6, P1 6–8, P2 8–11. CT = 8, 11, 6. TAT = 8, 10, 4. WT = 4, 5, 2. <strong>Average TAT ≈ 7.33, Average WT ≈ 3.67.</strong>"
        },
        {
          name: "Priority Scheduling",
          type: "Non-preemptive (unless stated)",
          formula: "Highest priority process chooses CPU. State clearly whether smaller number = higher priority.",
          steps: [
            "Arrival time aur priority ke saath ready queue banao.",
            "CPU free hone par highest-priority process choose karo.",
            "Non-preemptive me current process complete hone do; preemptive me arrival par compare karo.",
            "Starvation ka solution aging hai; answer me mention karo."
          ],
          practice: "<strong>Practice:</strong> P1(0,5,priority 2), P2(1,2,priority 1), P3(2,4,priority 3), lower number = higher priority, non-preemptive. At t=0 only P1 runs 0–5; then P2 5–7; then P3 7–11. CT = 5, 7, 11. TAT = 5, 6, 9. WT = 0, 4, 5. <strong>Average TAT ≈ 6.67, Average WT = 3.</strong>"
        },
        {
          name: "HRRN (Highest Response Ratio Next)",
          type: "Non-preemptive",
          formula: "Response Ratio = (Waiting Time + Burst Time) ÷ Burst Time = 1 + WT/BT",
          steps: [
            "Jab CPU free ho, us waqt tak aaye processes ke waiting times nikaalo.",
            "Har process ka response ratio calculate karo.",
            "Largest response ratio wale process ko run karo.",
            "HRRN starvation ko kam karta hai kyunki long waiting time ratio badha deta hai."
          ],
          practice: "<strong>Practice:</strong> P1(0,3), P2(2,6), P3(4,4), P4(6,5). P1 0–3. At t=3 only P2 is ready, so P2 3–9. At t=9: P3 ratio = (5+4)/4 = 2.25; P4 ratio = (3+5)/5 = 1.6. P3 runs 9–13, P4 13–18. CT = 3, 9, 13, 18. TAT = 3, 7, 9, 12. WT = 0, 1, 5, 7. <strong>Average TAT = 7.75, Average WT = 3.25.</strong>"
        }
      ]
    },
    {
      id: "bankers",
      title: "Banker's Algorithm",
      module: "I",
      intro: "Banker's Algorithm deadlock avoidance ka standard numerical hai. Need matrix, Work vector aur Finish array — teen cheezein table me dikhana zaroori hai.",
      formulas: [
        "Need[i][j] = Maximum[i][j] − Allocation[i][j]",
        "Safe check: Need[i] ≤ Work (component-wise) for some unfinished process",
        "After finishing i: Work = Work + Allocation[i]",
        "If all processes finish, state is safe; the finish order is the safe sequence"
      ],
      algorithms: [
        {
          name: "Safety Algorithm",
          type: "Deadlock avoidance",
          formula: "Work initially = Available; Finish[i] = false for all i.",
          steps: [
            "Need = Maximum − Allocation for every process and resource.",
            "Find an unfinished process i whose Need[i] ≤ Work component-wise.",
            "Agar mil gaya: Finish[i] = true; Work = Work + Allocation[i]; sequence me i add karo.",
            "Step 2 repeat karo. Agar sab Finish ho gaye, safe sequence mil gayi.",
            "Agar unfinished process bacha aur koi need fit nahi hoti, state unsafe hai."
          ],
          practice: "<strong>Rule:</strong> Request check me pehle Request ≤ Need aur Request ≤ Available verify karo. Phir pretend allocation karke safety algorithm dobara chalao. Agar safe state bachti hai to request grant hoti hai; warna wait/rollback."
        }
      ]
    },
    {
      id: "page",
      title: "Page Replacement",
      module: "I",
      intro: "Page fault tab hota hai jab page memory me nahi hota. Frame tables me har reference ke baad frames likho, F/H mark karo aur victim page ka reason do.",
      formulas: [
        "Page number = floor(logical address ÷ page size)",
        "Offset = logical address mod page size",
        "Page faults = number of F marks",
        "Hit ratio = hits ÷ total references; fault rate = faults ÷ total references"
      ],
      algorithms: [
        {
          name: "FIFO",
          type: "Replace oldest loaded page",
          formula: "Victim = page that entered memory first.",
          steps: [
            "Frames ko queue ki tarah treat karo.",
            "Page present ho to hit; queue order change nahi hota.",
            "Fault par empty frame me daalo; full ho to queue ka front evict karo.",
            "FIFO me Belady's anomaly possible hai (frames badhane par faults badh sakte hain)."
          ],
          practice: "<strong>Practice:</strong> Reference string 1,3,0,3,5,6,3,1,0,5,2,4 with 3 frames. FIFO faults = 11. Full table is included in the predicted page-replacement question below."
        },
        {
          name: "LRU",
          type: "Replace least recently used page",
          formula: "Victim = page whose last reference is oldest.",
          steps: [
            "Har hit par page ko most recently used banao.",
            "Fault par us page ko evict karo jiska last use sabse purana hai.",
            "Frame table ke saath last-use/order maintain karo.",
            "LRU stack algorithm hai, isliye Belady's anomaly nahi hoti."
          ],
          practice: "<strong>Practice:</strong> Same string 1,3,0,3,5,6,3,1,0,5,2,4 with 3 frames. LRU faults = 10. Detailed table is in the predicted solution below."
        },
        {
          name: "Optimal (OPT / MIN)",
          type: "Replace page not needed for longest time",
          formula: "Victim = page whose next use is farthest in the future (never used = infinity).",
          steps: [
            "Current reference ke baad future string dekho.",
            "Har loaded page ka next occurrence find karo.",
            "Jiska next use sabse door hai, use evict karo.",
            "Agar page future me kabhi nahi aata, use pehle evict kar sakte ho.",
            "Tie par frame order/lowest page choose karo; fault count same rahega."
          ],
          practice: "<strong>Practice:</strong> Same string with 3 frames. Optimal faults = 9. Full future-use decisions are shown in the predicted solution below."
        }
      ]
    },
    {
      id: "memory",
      title: "Memory Allocation: First Fit, Best Fit, Worst Fit",
      module: "I",
      intro: "Hole ka size process size se compare karo. Allocated process ke baad bacha hua space naya hole ban sakta hai. Har step ke baad updated hole list likho.",
      formulas: [
        "First Fit: scan from beginning; first hole ≥ process size",
        "Best Fit: smallest hole that is ≥ process size",
        "Worst Fit: largest available hole",
        "Remaining hole = hole size − allocated size"
      ],
      algorithms: [
        {
          name: "First Fit",
          type: "Variable partition allocation",
          formula: "First sufficient hole wins.",
          steps: ["Holes ko order me scan karo.", "Pehla hole jisme process fit ho, allocate karo.", "Bacha hua space new hole banao.", "Next process ke liye scanning wahi se continue karo."],
          practice: "<strong>Practice:</strong> Holes 150, 350, 500, 250; P1=200, P2=120, P3=400. First Fit: P1→350 (rem 150), P2→150 (rem 30), P3→500 (rem 100). P2 ke liye first original 150 hole use hua. Final holes: 30, 150, 100, 250."
        },
        {
          name: "Best Fit",
          type: "Variable partition allocation",
          formula: "Smallest sufficient hole wins.",
          steps: ["Har process ke liye sab holes check karo.", "Process size se bada/equal sabse chhota hole choose karo.", "Allocate karke leftover hole banao.", "Best fit usually small leftover holes banata hai, jo external fragmentation badha sakte hain."],
          practice: "<strong>Practice:</strong> Same data. Best Fit: P1→250 (rem 50), P2→150 (rem 30), P3→500 (rem 100). Final holes: 30, 350, 50, 100."
        },
        {
          name: "Worst Fit",
          type: "Variable partition allocation",
          formula: "Largest hole wins.",
          steps: ["Har process ke liye largest hole choose karo.", "Allocate karo aur bada leftover banao.", "Repeat karo.", "Kuch cases me worst fit jaldi fail ho sakta hai kyunki large holes chhote ho jate hain."],
          practice: "<strong>Practice:</strong> Same data. Worst Fit: P1→500 (rem 300), P2→350 (rem 230), P3=400 cannot fit in 300/250/230/150. So P3 waits. Final holes: 150, 230, 300, 250."
        }
      ]
    },
    {
      id: "paging",
      title: "Paging & Address Translation",
      module: "I",
      intro: "Paging me logical address do parts me tootta hai: page number + offset. Physical address frame number + same offset se banta hai. Units ko bytes me convert karna mat bhoolo.",
      formulas: [
        "Page size = frame size",
        "Number of pages = logical address space ÷ page size",
        "Number of frames = physical memory ÷ frame size",
        "Page number = logical address ÷ page size (integer part)",
        "Offset = logical address mod page size",
        "Physical address = frame number × frame size + offset",
        "Address bits = log2(number of entries) + log2(entry size)"
      ],
      algorithms: [
        {
          name: "Address translation",
          type: "Page table + MMU",
          formula: "Physical = Frame(page number) × Page size + Offset",
          steps: [
            "Page size se offset bits nikaalo: log2(page size in bytes).",
            "Page number bits = log2(number of pages).",
            "Logical address bits = page bits + offset bits.",
            "Physical address bits = frame bits + offset bits.",
            "Logical address ko page number aur offset me divide karo.",
            "Page table se page ka frame number lo; physical address calculate karo.",
            "Page table missing ho to physical address determine nahi ho sakta."
          ],
          practice: "<strong>Practice:</strong> Page size 2 KB; logical address 9000; page table: page 0→frame 5, page 1→2, page 2→8, page 3→1, page 4→10. Page = floor(9000/2048) = 4; offset = 9000 − 4×2048 = 808. Frame = 10. Physical = 10×2048 + 808 = <strong>21,288</strong>."
        }
      ]
    },
    {
      id: "segmentation",
      title: "Segmentation",
      module: "I",
      intro: "Segmentation variable-size logical segments use karta hai. Har segment ka base (start in physical memory) aur limit (length) hota hai. Offset ko limit se compare karna compulsory hai.",
      formulas: [
        "Valid only if 0 ≤ offset < limit",
        "Physical address = base + offset",
        "Segment number selects the segment-table entry",
        "Offset ≥ limit → invalid address / trap"
      ],
      algorithms: [
        {
          name: "Base-and-limit translation",
          type: "Segmentation hardware",
          formula: "Check offset < limit, then Physical = Base + Offset.",
          steps: [
            "Logical address se segment number aur offset alag karo.",
            "Segment table se base aur limit lo.",
            "Offset < limit check karo.",
            "Valid ho to base + offset; invalid ho to trap/report."
          ],
          practice: "<strong>Practice:</strong> Segment 0 base 1000 limit 400; segment 1 base 2500 limit 100; segment 2 base 500 limit 300. (0,250) → 1250 valid. (1,120) → invalid. (2,299) → 799 valid."
        }
      ]
    },
    {
      id: "disk",
      title: "Disk Scheduling",
      module: "II",
      intro: "Head movement = |current cylinder − next serviced cylinder|. Direction, boundary handling aur return jump ko exam convention ke hisaab se count karo. Har algorithm me sequence pehle likho, phir movement.",
      formulas: [
        "Total head movement = sum of |current − next|",
        "FCFS: request queue order",
        "SSTF: nearest request from current head",
        "SCAN: go to disk boundary in current direction, then reverse",
        "C-SCAN: go to boundary, jump to other end, continue same direction",
        "LOOK/C-LOOK: go only up to last request, not the disk boundary"
      ],
      algorithms: [
        {
          name: "FCFS",
          type: "Disk scheduling",
          formula: "Serve requests exactly in queue order.",
          steps: ["Queue order copy karo.", "Har adjacent pair ka absolute difference add karo.", "No direction needed."],
          practice: "<strong>Practice:</strong> Head 60; queue 80,20,100,40. FCFS movement = |60−80| + |80−20| + |20−100| + |100−40| = 20+60+80+60 = <strong>220</strong>."
        },
        {
          name: "SSTF",
          type: "Disk scheduling",
          formula: "At each step choose nearest pending request.",
          steps: ["Current head se sab pending requests ki distance nikaalo.", "Nearest request service karo.", "Repeat until queue empty.", "Tie par queue order ya lower cylinder choose karo; rule likho."],
          practice: "<strong>Practice:</strong> Head 60; queue 80,20,100,40. SSTF: 60→40 (20), 40→20 (20), 20→80 (60), 80→100 (20). Total = <strong>120</strong>."
        },
        {
          name: "SCAN",
          type: "Elevator algorithm",
          formula: "Move to boundary in the current direction, servicing requests on the way; then reverse.",
          steps: ["Direction confirm karo.", "Us direction ke requests sort karo.", "Boundary tak jao (even if no request there).", "Reverse karke remaining requests service karo."],
          practice: "<strong>Practice:</strong> Cylinders 0–99, head 50, queue 10,90,40,80, initial direction up. SCAN: 80,90,99,40,10. Movement = 30+10+9+59+30 = <strong>138</strong>."
        },
        {
          name: "C-SCAN",
          type: "Circular SCAN",
          formula: "Service only in one direction; at boundary jump to the other end and continue in the same direction.",
          steps: ["Direction fix karo.", "Boundary tak requests service karo.", "Other end par jump karo (jump bhi head movement hai).", "Same direction me remaining requests service karo."],
          practice: "<strong>Practice:</strong> Same data, direction up. C-SCAN: 80,90,99, jump to 0, then 10,40. Movement = 30+10+9+99+10+30 = <strong>188</strong> (jump counted)."
        },
        {
          name: "LOOK",
          type: "SCAN without boundary",
          formula: "Reverse only after the last request in the current direction, not at the disk boundary.",
          steps: ["Direction ke requests sort karo.", "Last request tak jao.", "Reverse karo; boundary tak jaane ki zaroorat nahi.", "Remaining requests service karo."],
          practice: "<strong>Practice:</strong> Same data, direction up. LOOK: 80,90, then reverse to 40,10. Movement = 30+10+50+30 = <strong>120</strong>."
        },
        {
          name: "C-LOOK",
          type: "Circular LOOK",
          formula: "Service in one direction up to the last request, then jump to the lowest request and continue.",
          steps: ["Direction ke last request tak jao.", "Lowest pending request par jump karo.", "Jump movement count karo.", "Same direction me remaining requests service karo."],
          practice: "<strong>Practice:</strong> Same data, direction up. C-LOOK: 80,90, jump to 10, then 40. Movement = 30+10+80+30 = <strong>150</strong> (jump counted)."
        }
      ]
    },
    {
      id: "other",
      title: "Other Numericals",
      module: "II",
      intro: "Disk capacity aur frame-count jaise direct formula questions me units aur powers of two ka use karo.",
      formulas: [
        "Disk capacity = drives × platters/drive × surfaces/platter × tracks/surface × sectors/track × bytes/sector",
        "Frames = physical memory ÷ frame size",
        "1 KB = 2^10 bytes; 1 MB = 2^20 bytes; 1 GB = 2^30 bytes (unless decimal units are specified)"
      ],
      algorithms: [
        {
          name: "Disk capacity",
          type: "Storage calculation",
          formula: "Multiply all levels of the storage hierarchy; convert bytes to GB/GiB at the end.",
          steps: ["Sab values same units me likho.", "Surfaces = platters × surfaces per platter.", "Total sectors = surfaces × tracks × sectors per track.", "Capacity = sectors × bytes per sector.", "Decimal GB (10^9) aur binary GiB (2^30) dono me answer likho."],
          practice: "<strong>Practice:</strong> 4 drives, 8 platters/drive, 2 surfaces/platter, 1000 tracks/surface, 200 sectors/track, 1 KB/sector. Surfaces = 4×8×2 = 64. Sectors = 64×1000×200 = 12,800,000. Bytes = 12,800,000×1024 = 13,107,200,000. <strong>= 13.1072 GB = 12.207 GiB.</strong>"
        },
        {
          name: "Frame count",
          type: "Paging calculation",
          formula: "Number of frames = physical memory ÷ page/frame size",
          steps: ["Physical memory ko bytes me convert karo.", "Frame size ko bytes me convert karo.", "Divide karo; powers of 2 use karna fast hai."],
          practice: "<strong>Practice:</strong> Physical memory 2 GB, page size 4 KB. Frames = 2^31 ÷ 2^12 = 2^19 = <strong>524,288 frames</strong>."
        }
      ]
    }
  ]
};
