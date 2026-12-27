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
        int found = -1;
        for (int k = 0; k < count; k++) {
            if (kept[k].number == s.number) {
                found = k;
            }
        }
        if (found == -1) {
            kept[count] = s;
            count++;
        } else if (kept[found].label == s.label) {
            copies++;
        } else {
            printf("ask about slip %d: %d or %d\n", s.number, kept[found].label, s.label);
            conflicts++;
        }
    }
    printf("kept %d, copies %d, conflicts %d\n", count, copies, conflicts);
    return 0;
}
