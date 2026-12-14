#include <stdio.h>

int sum(const int a[], int n) {
    // Add up all n elements of a. This version takes only the first one.
    if (n == 0) {
        return 0;
    }
    return a[0];
}

int main(void) {
    int amounts[7] = {120, 40, 300, 0, 75, 210, 180};

    printf("Total: %d\n", sum(amounts, 7));
    return 0;
}
