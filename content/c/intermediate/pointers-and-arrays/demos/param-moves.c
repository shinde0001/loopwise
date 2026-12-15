#include <stdio.h>

int count_zeros(const int a[], int n) {
    int zeros = 0;

    while (n > 0) {
        if (*a == 0) {
            zeros++;
        }
        a++;
        n--;
    }
    return zeros;
}

int main(void) {
    int week[7] = {120, 0, 300, 0, 75, 0, 210};

    printf("%d\n", count_zeros(week, 7));
    printf("%d\n", week[0]);
    return 0;
}
