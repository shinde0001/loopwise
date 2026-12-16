#include <signal.h>
#include <stdio.h>

static volatile sig_atomic_t handled = 0;

static void on_signal(int number) {
    (void)number;
    handled = handled + 1;
}

int main(void) {
    struct sigaction action = {0};
    action.sa_handler = on_signal;
    sigemptyset(&action.sa_mask);
    sigaction(SIGUSR1, &action, NULL);
    sigset_t block;
    sigemptyset(&block);
    sigaddset(&block, SIGUSR1);
    sigprocmask(SIG_BLOCK, &block, NULL);
    raise(SIGUSR1);
    raise(SIGUSR1);
    raise(SIGUSR1);
    sigprocmask(SIG_UNBLOCK, &block, NULL);
    printf("three signals sent, handled %d\n", (int)handled);
    return 0;
}
