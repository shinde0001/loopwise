#include <signal.h>
#include <stdio.h>

static volatile sig_atomic_t stop = 0;

static void on_interrupt(int number) {
    (void)number;
    stop = 1;
}

int main(void) {
    int n;
    int stop_at;
    if (scanf("%d %d", &n, &stop_at) != 2 || n < 0) {
        return 1;
    }
    struct sigaction action = {0};
    action.sa_handler = on_interrupt;
    sigemptyset(&action.sa_mask);
    sigaction(SIGINT, &action, NULL);
    int done = 0;
    for (int job = 1; job <= n && !stop; job++) {
        printf("Job %d done\n", job);
        done++;
        if (job == stop_at) {
            raise(SIGINT);
        }
    }
    if (stop) {
        printf("Stopped after %d jobs\n", done);
    } else {
        printf("All %d jobs done\n", n);
    }
    return 0;
}
