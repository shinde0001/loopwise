#include <stdio.h>

void find_range(const int values[], int n, int *smallest, int *largest) {
    // Find both values in one walk, and store them at the two addresses.
    // These two lines only show how to store a value there.
    *smallest = values[0];
    *largest = values[n - 1];
}

int main(void) {
    int values[50] = {0};
    int n = 0;
    int smallest = 0;
    int largest = 0;

    scanf("%d", &n);
    for (int i = 0; i < n && i < 50; i++) {
        scanf("%d", &values[i]);
    }
    // Call find_range here.

    printf("Smallest: %d\n", smallest);
    printf("Largest: %d\n", largest);
    return 0;
}
