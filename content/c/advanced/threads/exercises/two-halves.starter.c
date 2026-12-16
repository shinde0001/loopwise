#include <pthread.h>
#include <stdio.h>

typedef struct {
    const int *items;
    int count;
    long sum;
} Half;

static void *add_up(void *arg) {
    Half *half = arg;
    /* TODO: add the count items together, and store the result in half->sum. */
    (void)half;
    return NULL;
}

int main(void) {
    int n;
    int values[20];
    if (scanf("%d", &n) != 1 || n < 2 || n > 20) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            return 1;
        }
    }
    Half left = {values, n / 2, 0};
    Half right = {values + n / 2, n - n / 2, 0};
    /* TODO: start one thread for each half, and wait for both. */
    (void)add_up;
    printf("Left: %ld\nRight: %ld\nTotal: %ld\n", left.sum, right.sum, left.sum + right.sum);
    return 0;
}
