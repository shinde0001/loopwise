#include <stdio.h>

int main(void) {
    int week[7] = {120, 40, 300, 0, 75, 60, 210};

    week++;
    printf("%d\n", week[0]);
    return 0;
}
