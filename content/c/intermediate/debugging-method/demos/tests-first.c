#include <stdio.h>

int best_change(const int *changes, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        if (changes[i] > best) {
            best = changes[i];
        }
    }
    return best;
}

int failures = 0;

void check(const char *name, int got, int want) {
    if (got == want) {
        printf("ok    %s\n", name);
    } else {
        printf("FAIL  %s: got %d, want %d\n", name, got, want);
        failures++;
    }
}

int main(void) {
    int mixed[3] = {40, -90, 25};
    int losses[2] = {-90, -300};
    int one[1] = {-90};
    check("mixed day", best_change(mixed, 3), 40);
    check("only losses", best_change(losses, 2), -90);
    check("one change", best_change(one, 1), -90);
    printf("%d test(s) failed\n", failures);
    return 0;
}
