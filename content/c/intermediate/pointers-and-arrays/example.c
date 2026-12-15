#include <stdio.h>

void show(const char *label, const int *a, int n) {
    printf("%s:", label);
    for (int i = 0; i < n; i++) {
        printf(" %d", *(a + i));
    }
    printf("\n");
}

int main(void) {
    int week[7] = {120, 40, 300, 0, 75, 60, 210};

    show("Week", week, 7);
    show("Weekend", week + 5, 2);
    show("Middle", &week[2], 3);
    printf("%zu bytes, %zu days\n", sizeof week, sizeof week / sizeof week[0]);
    return 0;
}
