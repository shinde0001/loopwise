#include <stdio.h>

int main(void) {
    const char *names[3] = {"train", "validation", "test"};
    const int digits[3] = {0, 1, 7};
    int n;
    int counts[3][3] = {0};     /* [part][digit] */
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    int train = n * 60 / 100;
    int validation = n * 20 / 100;
    for (int i = 0; i < n; i++) {
        int label;
        if (scanf("%d", &label) != 1) {
            return 1;
        }
        int part = i < train ? 0 : i < train + validation ? 1 : 2;
        for (int d = 0; d < 3; d++) {
            if (digits[d] == label) {
                counts[part][d]++;
            }
        }
    }
    for (int part = 0; part < 3; part++) {
        printf("%s: %d %d %d\n", names[part], counts[part][0], counts[part][1], counts[part][2]);
    }
    for (int part = 0; part < 3; part++) {
        for (int d = 0; d < 3; d++) {
            if (counts[part][d] == 0) {
                printf("no %d in %s\n", digits[d], names[part]);
            }
        }
    }
    return 0;
}
