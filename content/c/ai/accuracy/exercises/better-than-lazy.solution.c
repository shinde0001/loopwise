#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int right = 0;
    int faults = 0;
    int found = 0;
    for (int i = 0; i < n; i++) {
        int y;
        int p;
        scanf("%d %d", &y, &p);
        right += p == y;
        faults += y;
        found += y == 1 && p == 1;
    }
    int lazy = n - faults > faults ? n - faults : faults;
    printf("Model: %d of %d\n", right, n);
    printf("Lazy: %d of %d\n", lazy, n);
    printf("Faults found: %d of %d\n", found, faults);
    printf("%s\n", right > lazy ? "Better than lazy" : "Not better than lazy");
    return 0;
}
