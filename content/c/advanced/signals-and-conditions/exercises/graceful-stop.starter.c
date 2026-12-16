#include <signal.h>
#include <stdio.h>

int main(void) {
    int n;
    int stop_at;
    if (scanf("%d %d", &n, &stop_at) != 2 || n < 0) {
        return 1;
    }
    /* TODO: install a handler for SIGINT that sets a flag (a volatile sig_atomic_t).
       Then do the jobs 1 to n: print "Job 3 done" after each one. When the job with the number stop_at
       is done, send SIGINT to yourself with raise. The loop must not start another job when the flag is set.
       At the end print "Stopped after K jobs" if the flag is set (K = jobs done), else "All n jobs done". */
    (void)n;
    (void)stop_at;
    return 0;
}
