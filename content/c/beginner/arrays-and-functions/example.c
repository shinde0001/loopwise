#include <stdio.h>

#define MAX_DAYS 31

int read_amounts(int a[], int max) {
    int n = 0;
    while (n < max && scanf("%d", &a[n]) == 1) {
        n++;
    }
    return n;
}

int sum(const int a[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total = total + a[i];
    }
    return total;
}

int largest(const int a[], int n) {
    int best = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > best) {
            best = a[i];
        }
    }
    return best;
}

int main(void) {
    int amounts[MAX_DAYS] = {0};
    int days = read_amounts(amounts, MAX_DAYS);

    if (days == 0) {
        printf("No amounts\n");
        return 0;
    }

    printf("Days: %d\n", days);
    printf("Total: %d\n", sum(amounts, days));
    printf("Largest: %d\n", largest(amounts, days));
    return 0;
}
