#include <stdio.h>

int sum(const int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + a[i];
    }
    return total;
}

int main(void) {
    int station[4] = {120, 40, 300, 0};
    int market[4] = {75, 60, 10, 90};
    int harbour[4] = {20, 5, 50, 80};

    printf("Station: %d\n", sum(station, 4));
    printf("Market: %d\n", sum(market, 4));
    printf("Harbour: %d\n", sum(harbour, 4));
    return 0;
}
