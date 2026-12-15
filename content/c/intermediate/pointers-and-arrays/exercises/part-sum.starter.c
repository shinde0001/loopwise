#include <stdio.h>

int sum(const int *a, int n) {
    int total = 0;

    for (int i = 0; i < n; i++) {
        total = total + a[i];
    }
    return total;
}

int main(void) {
    int week[7] = {0};
    int from = 0;
    int to = 0;

    for (int i = 0; i < 7; i++) {
        scanf("%d", &week[i]);
    }
    scanf("%d %d", &from, &to);
    if (from < 0 || to > 7 || from > to) {
        printf("Not a part of the week\n");
        return 0;
    }
    // Change this call, so that it adds up only the days from `from` up to `to`.
    printf("Sum: %d\n", sum(week, 7));
    return 0;
}
