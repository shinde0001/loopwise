#define _POSIX_C_SOURCE 200809L
#include <signal.h>
#include <stdio.h>
#include <sys/time.h>

#define ACCOUNTS 1000
#define PAYMENTS 200000

enum { BUILD, PAYMENTS_PART, REPORT, PARTS };

static volatile sig_atomic_t where = BUILD;
static volatile sig_atomic_t samples[PARTS];
static int balance[ACCOUNTS];

static void on_tick(int sig) {
    (void)sig;
    samples[where]++;
}

static int find_account(int id) {
    for (int i = 0; i < ACCOUNTS; i++) {
        if (i * 3 + 1000 == id) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    struct sigaction act = {0};
    act.sa_handler = on_tick;
    sigaction(SIGPROF, &act, NULL);
    struct itimerval tick = {{0, 1000}, {0, 1000}};
    setitimer(ITIMER_PROF, &tick, NULL);

    where = BUILD;
    for (int i = 0; i < ACCOUNTS; i++) {
        balance[i] = 1000000;
    }
    where = PAYMENTS_PART;
    for (int p = 0; p < PAYMENTS; p++) {
        balance[find_account(1000 + (p * 7 % ACCOUNTS) * 3)] -= 50;
    }
    where = REPORT;
    long total = 0;
    for (int i = 0; i < ACCOUNTS; i++) {
        total += balance[i];
    }

    struct itimerval stop = {{0, 0}, {0, 0}};
    setitimer(ITIMER_PROF, &stop, NULL);
    int all = samples[BUILD] + samples[PAYMENTS_PART] + samples[REPORT];
    printf("total of all balances: %ld\n", total);
    printf("at least 100 samples were taken: %s\n", all >= 100 ? "yes" : "no");
    printf("more than 90 percent of the samples fell into the payments: %s\n", samples[PAYMENTS_PART] * 10 > all * 9 ? "yes" : "no");
    return 0;
}
