#include <stdio.h>

void find_range(const int values[], int n, int *smallest, int *largest) {
    *smallest = values[0];
    *largest = values[0];
    for (int i = 1; i < n; i++) {
        if (values[i] < *smallest) {
            *smallest = values[i];
        }
        if (values[i] > *largest) {
            *largest = values[i];
        }
    }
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
    find_range(values, n, &smallest, &largest);

    printf("Smallest: %d\n", smallest);
    printf("Largest: %d\n", largest);
    return 0;
}
