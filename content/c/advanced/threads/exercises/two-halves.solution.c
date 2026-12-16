#include <pthread.h>
#include <stdio.h>

typedef struct {
    const int *items;
    int count;
    long sum;
} Half;

static void *add_up(void *arg) {
    Half *half = arg;
    long sum = 0;
    for (int i = 0; i < half->count; i++) {
        sum = sum + half->items[i];
    }
    half->sum = sum;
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
    pthread_t a;
    pthread_t b;
    if (pthread_create(&a, NULL, add_up, &left) != 0 || pthread_create(&b, NULL, add_up, &right) != 0) {
        return 1;
    }
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("Left: %ld\nRight: %ld\nTotal: %ld\n", left.sum, right.sum, left.sum + right.sum);
    return 0;
}
