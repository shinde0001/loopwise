#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <time.h>

#define ACCOUNTS 1000
#define PAYMENTS 20000

static int balance[ACCOUNTS];
static int ids[PAYMENTS];

static double now(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (double)t.tv_sec + (double)t.tv_nsec / 1e9;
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
    double build_time = 0, pay_time = 0, report_time = 0;
    double t = now();
    for (int i = 0; i < ACCOUNTS; i++) {
        balance[i] = 1000000;
    }
    for (int p = 0; p < PAYMENTS; p++) {
        ids[p] = 1000 + (p * 7 % ACCOUNTS) * 3;
    }
    build_time += now() - t;

    t = now();
    for (int p = 0; p < PAYMENTS; p++) {
        balance[find_account(ids[p])] -= 50;
    }
    pay_time += now() - t;

    t = now();
    long total = 0;
    for (int i = 0; i < ACCOUNTS; i++) {
        total += balance[i];
    }
    report_time += now() - t;

    double all = build_time + pay_time + report_time;
    printf("total of all balances: %ld\n", total);
    printf("the payments are the biggest part: %s\n", pay_time > build_time && pay_time > report_time ? "yes" : "no");
    printf("the payments need more than 90 percent of the time: %s\n", pay_time > 0.9 * all ? "yes" : "no");
    return 0;
}
