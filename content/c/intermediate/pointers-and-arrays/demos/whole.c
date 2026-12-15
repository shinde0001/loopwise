#include <stdio.h>

int main(void) {
    int week[7] = {120, 40, 300, 0, 75, 60, 210};

    printf("week:      %p\n", (void *)week);
    printf("&week:     %p\n", (void *)&week);
    printf("week + 1:  %p\n", (void *)(week + 1));
    printf("&week + 1: %p\n", (void *)(&week + 1));
    return 0;
}
