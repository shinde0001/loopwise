#include <stdio.h>

#define ACCOUNTS 2000

static long balance[ACCOUNTS];
static long steps;

static long sum_all(void) {
    long sum = 0;
    for (int i = 0; i < ACCOUNTS; i++) {
        steps++;
        sum += balance[i];
    }
    return sum;
}

int main(void) {
    for (int i = 0; i < ACCOUNTS; i++) {
        balance[i] = 100 + i % 50;
    }

    long checksum_a = 0;
    steps = 0;
    for (int i = 0; i < ACCOUNTS; i++) {
        checksum_a += balance[i] * 1000 / sum_all();
    }
    long steps_a = steps;

    long checksum_b = 0;
    steps = 0;
    long total = sum_all();
    for (int i = 0; i < ACCOUNTS; i++) {
        checksum_b += balance[i] * 1000 / total;
    }
    long steps_b = steps;

    printf("the sum is calculated in every round: %ld steps\n", steps_a);
    printf("the sum is calculated once: %ld steps\n", steps_b);
    printf("same answer: %s\n", checksum_a == checksum_b ? "yes" : "no");
    return 0;
}
