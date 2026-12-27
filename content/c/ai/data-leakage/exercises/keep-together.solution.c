#include <stdio.h>

int main(void) {
    int slip;
    int train = 0, test = 0;
    while (scanf("%d", &slip) == 1) {
        int is_test = slip % 5 == 0;
        printf("slip %d %s\n", slip, is_test ? "test" : "train");
        if (is_test) {
            test++;
        } else {
            train++;
        }
    }
    printf("train %d, test %d\n", train, test);
    return 0;
}
