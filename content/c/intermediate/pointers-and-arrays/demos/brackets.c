#include <stdio.h>

int main(void) {
    int week[7] = {120, 40, 300, 0, 75, 60, 210};
    int *p = week + 2;

    printf("%d %d\n", week[2], *(week + 2));
    printf("%d %d\n", p[0], p[1]);
    printf("%d\n", 2[week]);
    return 0;
}
