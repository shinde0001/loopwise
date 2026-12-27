#include <stdio.h>
#define MINUTES 100

float accuracy(const int *y, const int *p, int n) {
    int right = 0;
    for (int i = 0; i < n; i++) {
        if (p[i] == y[i]) {
            right++;
        }
    }
    return (float)right / n;
}

int faults_found(const int *y, const int *p, int n) {
    int found = 0;
    for (int i = 0; i < n; i++) {
        found += y[i] == 1 && p[i] == 1;
    }
    return found;
}

int main(void) {
    float x[MINUTES];
    int y[MINUTES] = {0};
    int lazy[MINUTES] = {0};
    int rule[MINUTES];
    for (int i = 0; i < MINUTES; i++) {
        x[i] = 29.0f + i % 3;
    }
    x[40] = 47.0f;
    x[41] = 52.0f;
    y[40] = 1;
    y[41] = 1;
    x[70] = 39.0f;
    x[71] = 41.0f;
    x[72] = 40.0f;
    for (int i = 0; i < MINUTES; i++) {
        rule[i] = x[i] > 38.0f;
    }
    printf("lazy: accuracy %.2f, faults found %d of 2\n", accuracy(y, lazy, MINUTES), faults_found(y, lazy, MINUTES));
    printf("rule: accuracy %.2f, faults found %d of 2\n", accuracy(y, rule, MINUTES), faults_found(y, rule, MINUTES));
    return 0;
}
