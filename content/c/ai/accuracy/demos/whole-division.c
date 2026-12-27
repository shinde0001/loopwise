#include <stdio.h>

int main(void) {
    int right = 98;
    int n = 100;
    float wrong_way = right / n;
    float good_way = (float)right / n;
    printf("right / n:        %.2f\n", wrong_way);
    printf("(float)right / n: %.2f\n", good_way);
    return 0;
}
