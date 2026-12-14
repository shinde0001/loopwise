#include <stdio.h>

int find_sorted(const int a[], int n, int wanted) {
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        int middle = low + (high - low) / 2;
        if (a[middle] == wanted) {
            return middle;
        }
        if (a[middle] < wanted) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }
    return -1;
}

int main(void) {
    int a[5] = {40, 30, 10, 20, 50};

    if (find_sorted(a, 5, 40) == -1) {
        printf("40 was not found\n");
    } else {
        printf("40 was found\n");
    }
    return 0;
}
