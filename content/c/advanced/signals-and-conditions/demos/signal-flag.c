#include <signal.h>
#include <stdio.h>

static volatile sig_atomic_t got_signal = 0;

static void on_signal(int number) {
    (void)number;
    got_signal = 1;
}

int main(void) {
    struct sigaction action = {0};
    action.sa_handler = on_signal;
    sigemptyset(&action.sa_mask);
    sigaction(SIGUSR1, &action, NULL);
    printf("before: %d\n", (int)got_signal);
    raise(SIGUSR1);
    printf("after: %d\n", (int)got_signal);
    return 0;
}
