#include <stdio.h>

static const char *place_names[3] = {"city", "village", "post"};
static const int digits[3] = {0, 1, 7};

int main(void) {
    int n;
    int counts[3][3] = {0};
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        int label, place;
        if (scanf("%d %d", &label, &place) != 2) {
            return 1;
        }
        for (int d = 0; d < 3; d++) {
            if (digits[d] == label) {
                counts[d][place]++;
            }
        }
    }

    int missing = 0;
    for (int d = 0; d < 3; d++) {
        for (int p = 0; p < 3; p++) {
            if (counts[d][p] == 0) {
                printf("missing: %d from %s\n", digits[d], place_names[p]);
                missing++;
            }
        }
    }
    printf("%d of 9 groups missing\n", missing);
    return 0;
}
