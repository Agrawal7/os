window.OS_REVISION = {
  moduleTopics: [
    {
      module: "I",
      title: "1. Operating System: functions, services and types",
      points: [
        "OS hardware aur user ke beech system software interface hai; CPU, memory, files aur I/O manage karta hai.",
        "Main functions: process management, memory management, file management, device management, protection/security, accounting.",
        "User services: user interface, program execution, I/O, file-system operations, communication, error detection.",
        "System services: resource allocation, accounting, protection and security.",
        "Types: batch, interactive, time-sharing, real-time, multiprocessor, multiuser, multithreaded.",
        "Multiprogramming CPU utilisation ke liye; multitasking interactivity ke liye; multiprocessing parallel CPUs ke liye."
      ],
      qids: ["pyq-os-types", "pyq-os-functions", "imp-multiuser-multiprocessor"]
    },
    {
      module: "I",
      title: "2. OS structure, components and kernels",
      points: [
        "OS components: process manager, memory manager, file system, I/O manager, network stack, protection system.",
        "Monolithic kernel: all core services in kernel space; fast but large and less isolated.",
        "Microkernel: minimal kernel; file/device/network services user space me; message passing; safer but IPC overhead.",
        "Kernel privileged mode me run hota hai; user programs restricted mode me.",
        "System call user mode se kernel mode me controlled entry deta hai."
      ],
      qids: ["pyq-monolithic-microkernel", "pyq-system-calls"]
    },
    {
      module: "I",
      title: "3. Process concept, PCB and states",
      points: [
        "Process = program in execution; program passive entity hai, process active.",
        "PCB (Process Control Block) me PID, state, program counter, registers, memory limits, open files, scheduling info hoti hai.",
        "Five states: New, Ready, Running, Waiting, Terminated.",
        "Transitions: admitted, dispatch, interrupt, I/O wait, I/O completion, exit.",
        "Context switch me current process ka state save hota hai aur next process ka restore."
      ],
      qids: ["pyq-process-states", "imp-process-thread-paging"]
    },
    {
      module: "I",
      title: "4. Threads and thread management",
      points: [
        "Thread = lightweight unit of execution inside a process; shares code, data and files.",
        "Each thread has its own stack, registers, program counter and thread ID.",
        "Benefits: responsiveness, resource sharing, lower creation/switch cost, scalability on multicore.",
        "User-level threads kernel ko invisible; kernel-level threads OS dwara scheduled.",
        "Models: many-to-one, one-to-one, many-to-many.",
        "Threads create race conditions, so shared data needs synchronization."
      ],
      qids: ["imp-process-thread-paging", "imp-threads"]
    },
    {
      module: "I",
      title: "5. Process synchronization and critical section",
      points: [
        "Race condition: two processes access shared data and result depends on timing.",
        "Critical section = code jo shared resource access karta hai.",
        "Three requirements: mutual exclusion, progress, bounded waiting.",
        "Peterson's solution software-based two-process solution; busy waiting and modern-memory-ordering limitations hain.",
        "Hardware solutions: test-and-set, compare-and-swap; higher-level: mutex, semaphore, monitor."
      ],
      qids: ["pyq-critical-section", "pyq-semaphores", "imp-ipc"]
    },
    {
      module: "I",
      title: "6. Semaphores and classical synchronization",
      points: [
        "Semaphore integer + atomic wait/signal; counting semaphore resource count, binary semaphore mutual exclusion.",
        "wait(S): wait until S > 0, then S--; signal(S): S++ (blocking implementation queue use karti hai).",
        "Classical problems: bounded buffer, readers-writers, dining philosophers.",
        "Bounded buffer: empty, full and mutex semaphores; wrong lock order deadlock de sakta hai.",
        "Dining philosophers: fork-per-philosopher deadlock; room semaphore or asymmetric order se solve.",
        "Reader-writer: multiple readers allowed, writer exclusive; writer starvation possible."
      ],
      qids: ["pyq-semaphores", "pyq-bounded-buffer", "pyq-dining-philosophers", "imp-reader-writer"]
    },
    {
      module: "I",
      title: "7. CPU scheduling basics and scheduler types",
      points: [
        "Long-term scheduler job pool se ready queue me laata hai; degree of multiprogramming control karta hai.",
        "Short-term scheduler ready queue se CPU assign karta hai; fastest and most frequent.",
        "Medium-term scheduler process ko memory se disk par swap karta hai (suspend/resume).",
        "Preemptive scheduling me running process ko interrupt kiya ja sakta hai; non-preemptive me process complete/I/O wait tak chalega.",
        "Metrics: CPU utilisation, throughput, TAT, WT, response time."
      ],
      qids: ["pyq-schedulers", "imp-preemptive"]
    },
    {
      module: "I",
      title: "8. CPU scheduling algorithms",
      points: [
        "FCFS: simple, non-preemptive, convoy effect.",
        "SJF/SRTF: minimum average waiting time; future burst unknown, starvation possible.",
        "RR: time quantum, interactive, response time good; quantum too small = overhead.",
        "Priority: highest priority first; starvation solved by aging.",
        "HRRN: response ratio = (WT + BT)/BT; non-preemptive and starvation-resistant.",
        "Syllabus names “Least Complete Next” and “Shortest Time to Go” are not universal names; interpret them carefully and state your assumption."
      ],
      qids: ["num-rr-2024", "num-srtf-2025", "num-fcfs-sjf-2025", "num-sjf-2026", "num-priority-predicted", "num-hrrn-predicted", "imp-lcn-srtf-terms", "imp-priority-hrrn", "num-rr-practice"]
    },
    {
      module: "I",
      title: "9. Deadlock",
      points: [
        "Deadlock = processes forever waiting for resources held by each other.",
        "Four necessary conditions: mutual exclusion, hold-and-wait, no preemption, circular wait.",
        "Prevention: break at least one condition (request all resources, release before request, preemption, global ordering).",
        "Avoidance: Banker's Algorithm; safe state check with Need, Work, Finish.",
        "Detection: wait-for graph/resource-allocation graph; recovery: terminate processes, preempt resources, rollback.",
        "Deadlock and starvation are different: deadlock me no progress possible, starvation me progress possible but unfair."
      ],
      qids: ["pyq-deadlock-conditions", "num-bankers-2024", "num-bankers-2025", "num-bankers-request-predicted", "pred-deadlock-detection-recovery"]
    },
    {
      module: "I",
      title: "10. Memory management: allocation, relocation and protection",
      points: [
        "Logical address CPU generates; physical address actual RAM location; MMU translates.",
        "Contiguous allocation: fixed partitions (internal fragmentation) and dynamic partitions (external fragmentation).",
        "First Fit, Best Fit, Worst Fit; compaction external fragmentation kam kar sakta hai.",
        "Relocation: base register + logical address; limit register protection deta hai.",
        "Sharing: common code pages read-only share ho sakte hain; copy-on-write private data ke liye."
      ],
      qids: ["imp-memory-hierarchy", "imp-logical-physical", "imp-partitions", "imp-fit-theory", "imp-fragmentation", "num-memory-fit-1", "num-memory-fit-2", "imp-memory-relocation"]
    },
    {
      module: "I",
      title: "11. Paging and address translation",
      points: [
        "Logical memory fixed-size pages; physical memory same-size frames.",
        "Page table page number ko frame number se map karta hai; TLB translation cache hai.",
        "No external fragmentation; internal fragmentation last page me possible.",
        "Logical address bits = page-number bits + offset bits.",
        "Physical address bits = frame-number bits + offset bits.",
        "Page table size = number of pages × PTE size; bade address space me multilevel page table."
      ],
      qids: ["num-paging-bits-2024", "num-frames-2025", "num-address-bits-assignment", "num-page-count-assignment", "num-page-size-assignment", "num-translation-assignment", "num-page-table-size-assignment", "num-page-offset-assignment"]
    },
    {
      module: "I",
      title: "12. Segmentation",
      points: [
        "Segmentation variable-size logical units: code, data, stack, etc.",
        "Segment table entry: base + limit.",
        "Offset < limit valid; physical = base + offset.",
        "Advantages: logical view, sharing/protection per segment; disadvantage: external fragmentation.",
        "Paging fixed-size (no external fragmentation); segmentation variable-size (logical, external fragmentation).",
        "Combined segmentation + paging: segment table points to page tables."
      ],
      qids: ["imp-paging-segmentation", "imp-segmentation", "num-segmentation-assignment"]
    },
    {
      module: "I",
      title: "13. Virtual memory, demand paging and thrashing",
      points: [
        "Virtual memory process ko physical memory se bada logical address space deti hai.",
        "Demand paging pages ko on-demand load karti hai; page fault par OS page laata hai.",
        "Valid-invalid bit batata hai page memory me hai ya nahi.",
        "Page replacement: FIFO (Belady's anomaly), LRU (stack algorithm), Optimal (future knowledge, benchmark).",
        "Thrashing = excessive paging, CPU utilisation low; working-set model and PFF se control.",
        "EAT = (1−p)×memory access + p×page-fault service time."
      ],
      qids: ["imp-virtual-demand-paging", "num-page-lru-opt-2024", "num-optimal-2025", "num-page-fifo-lru-assignment", "num-page-practice-predicted", "pred-thrashing", "imp-page-replacement-comparison"]
    },
    {
      module: "II",
      title: "14. I/O subsystem, devices and performance",
      points: [
        "I/O devices block (disk) or character (keyboard) ho sakte hain; controller + device driver hardware ko handle karte hain.",
        "I/O subsystem functions: request scheduling, buffering, caching, spooling, error handling, protection.",
        "Programmed I/O CPU waste karta hai; interrupt-driven I/O better; DMA block transfers ke liye CPU offload karta hai.",
        "Buffering speed mismatch absorb karta hai; caching frequently used data ki copy rakhta hai; spooling dedicated device ke liye disk queue banata hai.",
        "Disk access time = seek + rotational latency + transfer + controller overhead."
      ],
      qids: ["pyq-io-buffering", "pyq-io-subsystem", "imp-dma", "imp-disk-access-time", "imp-io-devices"]
    },
    {
      module: "II",
      title: "15. Disk storage and disk scheduling",
      points: [
        "Platter surfaces, tracks, sectors, cylinders; capacity = drives × platters × surfaces × tracks × sectors × bytes.",
        "Seek time head movement; rotational latency = ½ rotation for average; transfer time data size/rate.",
        "FCFS fair but slow; SSTF shortest seek but starvation possible.",
        "SCAN elevator; C-SCAN circular; LOOK/C-LOOK only go to last request.",
        "Direction and return-jump convention exam me explicitly likhna."
      ],
      qids: ["num-disk-capacity-2024", "num-disk-fcfs-sstf-2025", "num-disk-scan-2024", "num-disk-scan-cscan-assignment", "num-look-clook-predicted", "imp-fcfs-sstf-compare", "imp-scan-look-compare"]
    },
    {
      module: "II",
      title: "16. RAID",
      points: [
        "RAID combines disks for performance, capacity and reliability.",
        "RAID 0: striping, no redundancy; fast, any disk failure loses data.",
        "RAID 1: mirroring; reliable but 50% usable capacity.",
        "RAID 5: striping + distributed parity; one disk failure tolerated.",
        "RAID 6: double parity; two failures tolerated.",
        "RAID 10: mirror + stripe; good performance/reliability, expensive.",
        "RAID backup ka replacement nahi hai."
      ],
      qids: ["pred-raid"]
    },
    {
      module: "II",
      title: "17. File concept, access and sharing",
      points: [
        "File named, persistent collection of related data; attributes: name, size, type, location, protection, timestamps.",
        "Operations: create, open, read, write, seek, delete, truncate, close.",
        "Sequential access: read next; direct/random access: jump to block; indexed access: index by key.",
        "File pointer and open-file table per-process and system-wide state track karte hain.",
        "Sharing: permissions, locks, consistency semantics; remote sharing needs network file systems."
      ],
      qids: ["imp-open-file-directory", "imp-file-access", "imp-file-sharing"]
    },
    {
      module: "II",
      title: "18. Directories, allocation and file-system implementation",
      points: [
        "Single-level: one directory; name collisions. Two-level: per-user. Tree: hierarchy. Acyclic/graph: sharing.",
        "Contiguous allocation: fast, external fragmentation, file growth problem.",
        "Linked allocation: no external fragmentation, sequential access, pointer overhead.",
        "Indexed allocation: index blocks, direct access, overhead for small files.",
        "On-disk structures: boot block, superblock, inodes, data blocks, free-space bitmap.",
        "Free-space management: bitmap or linked list; directory implementation: linear list or hash table."
      ],
      qids: ["pyq-file-allocation", "imp-directory-structures", "pred-tree-directory", "imp-file-system-implementation"]
    },
    {
      module: "II",
      title: "19. File protection and security",
      points: [
        "Protection = access control; security = attacks and unauthorized access se defence.",
        "rwx permissions for owner/group/others; octal 755 = rwxr-xr-x.",
        "ACL: per-file list of users and rights; groups simplify permissions.",
        "RBAC: permissions roles ko, roles users ko assign hote hain; least privilege.",
        "File password/encryption application-level protection; permissions + encryption stronger.",
        "Process security: authentication, least privilege, input validation, buffer-overflow defence, sandboxing, audit."
      ],
      qids: ["pyq-file-protection", "imp-process-security"]
    },
    {
      module: "II",
      title: "20. Shell basics, types and vi editor",
      points: [
        "Shell command interpreter; user commands ko system calls/programs me convert karta hai.",
        "Types: Bourne sh, Bash, Csh, Ksh, Zsh, Fish.",
        "Bash Linux me common; $SHELL current login shell batata hai.",
        "vi modes: command/normal, insert, ex/colon.",
        "Command mode: navigation/delete/copy; insert mode: text; ex mode: save/quit/search.",
        "Common commands: i, Esc, :w, :q, :wq, :q!, dd, yy, p, /pattern."
      ],
      qids: ["imp-shell-types", "imp-vi-editor"]
    },
    {
      module: "II",
      title: "21. Shell scripts, variables, loops and functions",
      points: [
        "Script file me shebang #!/bin/bash; execute with chmod +x and ./script.sh.",
        "User variable: name=value; access: $name; export environment variable banata hai.",
        "System variables: $HOME, $PATH, $USER, $SHELL, $PWD, $?, $$, $#, $0, $1.",
        "Control flow: if-else, case, for, while, until.",
        "Function: name() { commands; }.",
        "Quoting: double quotes variable expand; single quotes literal."
      ],
      qids: ["imp-shell-script-basics", "imp-shell-variables", "imp-shell-loops-functions", "imp-shell-script-reverse", "pred-shell-script-sum", "imp-linux-commands"]
    },
    {
      module: "II",
      title: "22. System calls, pipes and filters",
      points: [
        "System call controlled kernel entry: fork, exec, wait, open, read, write, close, pipe, socket.",
        "Shell commands usually system calls use karte hain; redirection/pipes shell implement karta hai.",
        "Pipe | output ko next command ke input se jodta hai.",
        "Filter input read karke transformed output deta hai: grep, cut, sort, uniq, tr, sed, awk.",
        "Redirection > writes file; >> appends; < reads file.",
        "Exit status $? 0 = success, non-zero = error."
      ],
      qids: ["pyq-system-calls", "imp-pipes-filters", "imp-text-tools"]
    }
  ],

  revision: {
    definitions: [
      { term: "Operating System", text: "System software jo hardware aur user ke beech interface banata hai aur resources manage karta hai." },
      { term: "Process", text: "Program in execution; own address space, registers, PCB aur resources." },
      { term: "Thread", text: "Process ke andar execution ka lightweight unit; code/data share karta hai, stack/registers separate." },
      { term: "PCB", text: "Process Control Block: process ki state, PID, registers, memory aur scheduling information." },
      { term: "Context Switch", text: "CPU ko ek process se doosre par switch karte waqt state save/restore karna." },
      { term: "System Call", text: "User program ka controlled request to kernel for privileged operation." },
      { term: "Kernel", text: "OS ka privileged core jo process, memory, devices aur system calls manage karta hai." },
      { term: "Scheduler", text: "OS component jo ready processes me se next CPU assignment decide karta hai." },
      { term: "Dispatcher", text: "Scheduler ke decision ko execute karta hai: context switch aur CPU handover." },
      { term: "Critical Section", text: "Code segment jo shared resource ko access karta hai; ek time par limited processes." },
      { term: "Mutual Exclusion", text: "Ek time par sirf ek process critical section me; doosre wait karte hain." },
      { term: "Race Condition", text: "Shared data access ka result timing/order par depend karna." },
      { term: "Semaphore", text: "Atomic wait/signal wala synchronization variable; counting or binary." },
      { term: "Deadlock", text: "Processes ka permanent wait jahan har process doosre ke resource ka wait kar raha hai." },
      { term: "Starvation", text: "Process indefinitely wait karta hai though system overall progress kar raha hai." },
      { term: "Aging", text: "Waiting process ki priority time ke saath badhana, starvation kam karne ke liye." },
      { term: "Paging", text: "Fixed-size logical pages ko physical frames me map karna through page table." },
      { term: "Segmentation", text: "Variable-size logical segments ko base + limit se physical memory me map karna." },
      { term: "Virtual Memory", text: "Process ko physical RAM se bada logical address space dena; pages demand par load hote hain." },
      { term: "Demand Paging", text: "Page ko tab load karna jab required ho; page fault par." },
      { term: "Page Fault", text: "Required page memory me na hone par OS ka page fetch karna." },
      { term: "Thrashing", text: "Excessive page faults jisse CPU useful work kam karta hai." },
      { term: "Internal Fragmentation", text: "Allocated fixed block ke andar unused space." },
      { term: "External Fragmentation", text: "Total free memory sufficient hai but contiguous hole nahi hai." },
      { term: "TLB", text: "Translation Lookaside Buffer: recent page-to-frame translations ka fast cache." },
      { term: "Buffering", text: "I/O data ke liye temporary memory area; speed mismatch absorb karta hai." },
      { term: "Spooling", text: "Dedicated device ke jobs ko disk queue me rakhna, e.g., printer spool." },
      { term: "Caching", text: "Frequently used data ki fast copy rakhna to reduce access time." },
      { term: "RAID", text: "Multiple disks ka array for performance/reliability via striping, mirroring or parity." },
      { term: "Shell", text: "Command interpreter jo user commands ko programs/system calls me convert karta hai." },
      { term: "Filter", text: "Command jo stdin read karke transformed stdout deta hai, e.g., grep, sort." },
      { term: "IPC", text: "Inter-Process Communication: shared memory or message passing." }
    ],

    differences: [
      {
        title: "Process vs Thread",
        head: ["Basis", "Process", "Thread"],
        rows: [
          ["Address space", "Separate", "Shared within process"],
          ["Creation/switching cost", "High", "Low"],
          ["Communication", "IPC needed", "Shared memory easy"],
          ["Isolation", "Strong", "Weaker; one thread can crash process"],
          ["Unit", "Resource ownership + execution", "Execution only"]
        ]
      },
      {
        title: "Multiprogramming vs Multitasking vs Multiprocessing",
        head: ["Basis", "Multiprogramming", "Multitasking", "Multiprocessing"],
        rows: [
          ["Goal", "CPU utilisation", "Interactive response", "Parallel execution"],
          ["CPU count", "One CPU", "One or more", "Two or more CPUs/cores"],
          ["Switch trigger", "I/O wait", "Time slice + I/O", "Processes run simultaneously"],
          ["User feeling", "Not necessarily interactive", "Many tasks responsive", "Higher throughput and speed"]
        ]
      },
      {
        title: "Time-Sharing vs Real-Time System",
        head: ["Basis", "Time-Sharing", "Real-Time System"],
        rows: [
          ["Goal", "Fair response to many users", "Meet deadlines"],
          ["Scheduling", "Round-robin/time slices", "Priority + deadline scheduling"],
          ["Deadline", "Soft response target", "Hard/soft deadlines"],
          ["Example", "Linux multiuser server", "Airbag controller, video streaming"]
        ]
      },
      {
        title: "Monolithic vs Microkernel",
        head: ["Basis", "Monolithic", "Microkernel"],
        rows: [
          ["Kernel size", "Large; many services inside", "Small; minimal core"],
          ["Communication", "Direct function calls", "Message passing/IPC"],
          ["Speed", "Faster", "Usually slower"],
          ["Reliability/security", "Lower isolation", "Better isolation"],
          ["Example", "Traditional UNIX, Linux", "MINIX, QNX"]
        ]
      },
      {
        title: "Preemptive vs Non-Preemptive Scheduling",
        head: ["Basis", "Preemptive", "Non-Preemptive"],
        rows: [
          ["Running process", "Can be interrupted", "Runs until completion/I/O wait"],
          ["Examples", "RR, SRTF, preemptive priority", "FCFS, SJF, non-preemptive priority"],
          ["Responsiveness", "Better", "Can be poor"],
          ["Overhead", "Context-switch overhead", "Lower switching overhead"]
        ]
      },
      {
        title: "Paging vs Segmentation",
        head: ["Basis", "Paging", "Segmentation"],
        rows: [
          ["Division", "Fixed-size pages", "Variable-size logical segments"],
          ["Fragmentation", "Internal only", "External possible"],
          ["Address", "Page number + offset", "Segment number + offset"],
          ["Table", "Page table", "Segment table (base + limit)"],
          ["Programmer view", "Not visible", "Logical/programmer-visible"]
        ]
      },
      {
        title: "Internal vs External Fragmentation",
        head: ["Basis", "Internal", "External"],
        rows: [
          ["Where", "Inside allocated block", "Between free blocks"],
          ["Cause", "Fixed partition/page size", "Variable allocation"],
          ["Fix", "Smaller blocks, better fit", "Compaction, paging"],
          ["Example", "Last page partially used", "Total free RAM enough but no contiguous hole"]
        ]
      },
      {
        title: "Logical vs Physical Address",
        head: ["Basis", "Logical/Virtual", "Physical"],
        rows: [
          ["Generated by", "CPU/program", "Memory management unit"],
          ["Space", "Process virtual space", "Actual RAM"],
          ["Mapping", "Page/segment table", "Not mapped; final location"],
          ["Contiguity", "Need not be contiguous", "Frame/segment location in RAM"]
        ]
      },
      {
        title: "Fixed vs Dynamic Partitioning",
        head: ["Basis", "Fixed partitions", "Dynamic partitions"],
        rows: [
          ["Partition size", "Predefined", "Allocated to process size"],
          ["Fragmentation", "Internal", "External"],
          ["Flexibility", "Limited process size", "More flexible"],
          ["Complexity", "Simple", "Needs allocation algorithm/compaction"]
        ]
      },
      {
        title: "FIFO vs LRU vs Optimal Page Replacement",
        head: ["Basis", "FIFO", "LRU", "Optimal"],
        rows: [
          ["Victim", "Oldest loaded", "Least recently used", "Farthest future use"],
          ["Implementation", "Queue", "Stack/counters", "Future knowledge"],
          ["Belady's anomaly", "Possible", "No", "No"],
          ["Practical", "Simple", "Good, overhead", "Benchmark only"]
        ]
      },
      {
        title: "FCFS vs SSTF Disk Scheduling",
        head: ["Basis", "FCFS", "SSTF"],
        rows: [
          ["Order", "Queue order", "Nearest request first"],
          ["Seek performance", "Poor", "Usually better"],
          ["Starvation", "No", "Possible for far requests"],
          ["Implementation", "Simple", "Needs nearest-search"]
        ]
      },
      {
        title: "SCAN vs C-SCAN",
        head: ["Basis", "SCAN", "C-SCAN"],
        rows: [
          ["Movement", "Boundary tak, phir reverse", "Boundary tak, jump to other end"],
          ["Service on return", "Yes", "No; same direction continue"],
          ["Fairness", "Middle tracks better", "More uniform wait"],
          ["Head movement", "Lower on average", "Extra return jump"]
        ]
      },
      {
        title: "LOOK vs C-LOOK",
        head: ["Basis", "LOOK", "C-LOOK"],
        rows: [
          ["Boundary", "Last request tak", "Last request tak"],
          ["After end", "Reverse", "Jump to lowest request"],
          ["Efficiency", "Avoids boundary travel", "Avoids full return but counts jump"],
          ["Use", "SCAN improvement", "C-SCAN improvement"]
        ]
      },
      {
        title: "Contiguous vs Linked vs Indexed Allocation",
        head: ["Basis", "Contiguous", "Linked", "Indexed"],
        rows: [
          ["Access", "Sequential + direct", "Mainly sequential", "Direct"],
          ["Fragmentation", "External", "No external; pointer overhead", "No external; index overhead"],
          ["File growth", "Hard", "Easy", "Easy"],
          ["Reliability", "Simple", "Pointer damage can break chain", "Index block damage loses many blocks"]
        ]
      },
      {
        title: "Deadlock vs Starvation",
        head: ["Basis", "Deadlock", "Starvation"],
        rows: [
          ["Progress", "No process can proceed", "System may progress; one process waits"],
          ["Cause", "Circular wait and four conditions", "Unfair scheduling/priority"],
          ["Fix", "Prevention/avoidance/detection", "Aging/fair scheduling"],
          ["Resource", "Held forever in cycle", "Eventually may be available"]
        ]
      },
      {
        title: "Buffering vs Caching vs Spooling",
        head: ["Basis", "Buffering", "Caching", "Spooling"],
        rows: [
          ["Purpose", "Speed mismatch", "Reduce access time", "Queue jobs for dedicated device"],
          ["Storage", "Memory buffer", "Fast memory copy", "Disk spool area"],
          ["Example", "Keyboard buffer", "Page cache", "Print queue"],
          ["Scope", "I/O transfer", "Frequently used data", "Device sharing"]
        ]
      }
    ],
    formulas: [
      { name: "Turnaround Time", code: "TAT = CT − AT", note: "CT = completion time, AT = arrival time." },
      { name: "Waiting Time", code: "WT = TAT − BT", note: "BT = burst time. Average = sum ÷ n." },
      { name: "Response Ratio (HRRN)", code: "RR = (WT + BT) ÷ BT = 1 + WT/BT", note: "Largest RR gets the CPU next." },
      { name: "Banker's Need", code: "Need[i][j] = Max[i][j] − Allocation[i][j]", note: "Need component-wise compare with Work." },
      { name: "Banker's Work Update", code: "Work = Work + Allocation[i]", note: "Only after Finish[i] = true." },
      { name: "Page Number", code: "Page = floor(logical address ÷ page size)", note: "Use integer division." },
      { name: "Page Offset", code: "Offset = logical address mod page size", note: "Offset same rehta hai physical address me." },
      { name: "Physical Address", code: "Physical = frame × page size + offset", note: "Frame page table se aata hai." },
      { name: "Number of Pages", code: "Pages = logical address space ÷ page size", note: "Both in same units." },
      { name: "Number of Frames", code: "Frames = physical memory ÷ frame size", note: "Frame size = page size." },
      { name: "Address Bits", code: "bits = log2(entries) + log2(entry size in bytes)", note: "Page bits + offset bits = logical bits." },
      { name: "Page Table Size", code: "Page table = number of pages × PTE size", note: "Single-level page table; per process." },
      { name: "Segmentation Check", code: "Valid if 0 ≤ offset < limit; Physical = base + offset", note: "Offset = limit invalid (trap)." },
      { name: "Disk Capacity", code: "Drives × Platters × Surfaces × Tracks × Sectors × Bytes", note: "Surfaces = platters × surfaces/platter." },
      { name: "Disk Access Time", code: "Seek + Rotational Latency + Transfer + Controller", note: "Average rotational latency = ½ rotation." },
      { name: "Average Rotational Latency", code: "(60 ÷ RPM) ÷ 2 seconds", note: "Convert to ms if needed." },
      { name: "Total Head Movement", code: "Σ |current cylinder − next cylinder|", note: "Return jump ko convention ke hisaab se count karo." },
      { name: "C-SCAN Movement", code: "(end − start) + (end − 0) + ...", note: "Direction aur jump convention exam me likho." },
      { name: "Effective Access Time", code: "EAT = (1−p) × memory access + p × fault service time", note: "p = page-fault rate." },
      { name: "Throughput", code: "Completed processes ÷ total time", note: "CPU utilisation = busy time ÷ total time." }
    ],

    algorithms: [
      {
        name: "Banker's Algorithm",
        steps: [
          "Need = Maximum − Allocation.",
          "Work = Available; Finish = false.",
          "Find unfinished i with Need[i] ≤ Work.",
          "Finish[i] = true; Work += Allocation[i]; add i to safe sequence.",
          "Repeat. All finished → safe; otherwise unsafe."
        ]
      },
      {
        name: "Round Robin",
        steps: [
          "Ready queue FIFO; each process gets q time.",
          "Run front process for min(q, remaining BT).",
          "Not finished → enqueue at rear; new arrivals at boundary ka rule fix karo.",
          "Update CT when process completes; then TAT/WT."
        ]
      },
      {
        name: "FIFO Page Replacement",
        steps: [
          "Frames queue me maintain karo.",
          "Hit → no queue change.",
          "Fault with free frame → insert.",
          "Fault with full frames → remove queue front, insert new page."
        ]
      },
      {
        name: "LRU Page Replacement",
        steps: [
          "Maintain last-use time/order for every loaded page.",
          "Hit → update last-use.",
          "Fault with full frames → evict page with oldest last-use.",
          "Insert new page with current time."
        ]
      },
      {
        name: "Optimal Page Replacement",
        steps: [
          "Look at future references after current index.",
          "Find next use of each loaded page.",
          "Evict page with farthest next use; never used = infinity.",
          "Tie → choose frame order/lowest page; count faults."
        ]
      },
      {
        name: "First Fit / Best Fit / Worst Fit",
        steps: [
          "List holes in order.",
          "First Fit → first hole ≥ process; Best Fit → smallest such hole; Worst Fit → largest hole.",
          "Allocate, reduce hole, add leftover hole.",
          "If no hole fits → process waits/unallocated."
        ]
      },
      {
        name: "Demand Paging Page Fault",
        steps: [
          "Check valid-invalid bit.",
          "Invalid → trap to OS.",
          "Find free frame or replace victim.",
          "Load page, update page table/TLB, restart instruction."
        ]
      },
      {
        name: "SCAN Disk Scheduling",
        steps: [
          "Fix initial direction.",
          "Service requests in that direction up to boundary.",
          "Reverse direction.",
          "Service remaining requests; sum absolute movements."
        ]
      },
      {
        name: "C-SCAN Disk Scheduling",
        steps: [
          "Fix direction and service up to boundary.",
          "Jump to the opposite end (count jump if convention says so).",
          "Continue in same direction, servicing remaining requests.",
          "Sum movements; state jump convention."
        ]
      },
      {
        name: "Peterson's Solution",
        steps: [
          "flag[i] = true; turn = j.",
          "Wait while flag[j] && turn == j.",
          "Enter critical section; set flag[i] = false after exit.",
          "Busy waiting; only two processes; modern memory ordering needs barriers/atomics."
        ]
      }
    ],

    keywords: [
      { group: "OS basics", words: ["interface", "resource manager", "kernel", "user mode", "system call", "monolithic", "microkernel"] },
      { group: "Processes", words: ["process", "PCB", "context switch", "New", "Ready", "Running", "Waiting", "Terminated", "long-term", "short-term", "medium-term"] },
      { group: "Synchronization", words: ["race condition", "critical section", "mutual exclusion", "progress", "bounded waiting", "semaphore", "wait()", "signal()", "mutex", "busy waiting", "deadlock"] },
      { group: "CPU scheduling", words: ["arrival time", "burst time", "completion time", "turnaround time", "waiting time", "Gantt chart", "preemptive", "non-preemptive", "time quantum", "convoy effect", "starvation", "aging"] },
      { group: "Deadlock", words: ["mutual exclusion", "hold and wait", "no preemption", "circular wait", "safe state", "unsafe state", "Need", "Work", "Finish", "wait-for graph", "rollback"] },
      { group: "Memory", words: ["logical address", "physical address", "MMU", "page", "frame", "offset", "page table", "TLB", "segment", "base", "limit", "fragmentation", "thrashing", "working set"] },
      { group: "I/O and files", words: ["buffering", "caching", "spooling", "DMA", "interrupt", "seek time", "rotational latency", "transfer time", "contiguous", "linked", "indexed", "ACL", "RBAC"] },
      { group: "Shell", words: ["shebang", "variable", "export", "pipe", "filter", "redirection", "grep", "cut", "paste", "join", "tr", "uniq", "for", "while", "case", "function"] }
    ]
  }
};
