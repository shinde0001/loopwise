#include <stdio.h>

int main(void) {
    int right = 3, all = 4;
    float wrong_way = right / all;
    float good_way = (float)right / all;
    printf("%.2f %.2f\n", wrong_way, good_way);
    return 0;
}
