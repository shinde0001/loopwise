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
        // Count the right answers, the faults, and the faults that were found.
    }
    printf("Model: %d of %d\n", right, n);
    // Print the line of the lazy answer here.
    printf("Faults found: %d of %d\n", found, faults);
    // Print the verdict here.
    return 0;
}
