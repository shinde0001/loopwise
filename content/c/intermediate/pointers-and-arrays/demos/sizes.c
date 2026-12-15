#include <stdio.h>

int main(void) {
    int week[7] = {120, 40, 300, 0, 75, 60, 210};
    int *p = week;
    char title[] = "Week";

    printf("%zu %zu %zu\n", sizeof week, sizeof p, sizeof title);
    return 0;
}
