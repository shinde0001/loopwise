#include <stdio.h>

struct slip {
    int number;
    int label;
};

int main(void) {
    int n;
    struct slip kept[100];
    int count = 0, copies = 0, conflicts = 0;
    if (scanf("%d", &n) != 1 || n > 100) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        struct slip s;
        if (scanf("%d %d", &s.number, &s.label) != 2) {
            return 1;
        }
        /* Is there already a slip with this number in kept? */
        kept[count] = s;
        count++;
    }
    printf("kept %d, copies %d, conflicts %d\n", count, copies, conflicts);
    return 0;
}
