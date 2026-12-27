#include <stdio.h>

int main(void) {
    const char *names[3] = {"train", "validation", "test"};
    const int digits[3] = {0, 1, 7};
    int n;
    int counts[3][3] = {0};     /* [part][digit] */
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        int label;
        if (scanf("%d", &label) != 1) {
            return 1;
        }
        /* Which part does position i belong to? Count the digit there. */
    }
    for (int part = 0; part < 3; part++) {
        printf("%s: %d %d %d\n", names[part], counts[part][0], counts[part][1], counts[part][2]);
    }
    (void)digits;
    return 0;
}
