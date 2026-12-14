#include <stdio.h>

int main(void) {
    double early = 7 / 2;
    double good = 7 / 2.0;
    int late = 7 / 2.0;

    printf("%.1f %.1f %d\n", early, good, late);
    return 0;
}
