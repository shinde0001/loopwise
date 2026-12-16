#include <stdio.h>

struct Customer {
    int branch;
    const char *name;
};

int main(void) {
    struct Customer list[4] = {{2, "Ana"}, {2, "Ben"}, {1, "Cy"}, {2, "Di"}};
    int n = 4;
    for (int i = 0; i < n - 1; i++) {
        int smallest = i;
        for (int j = i + 1; j < n; j++) {
            if (list[j].branch < list[smallest].branch) {
                smallest = j;
            }
        }
        struct Customer spare = list[i];
        list[i] = list[smallest];
        list[smallest] = spare;
    }
    for (int i = 0; i < n; i++) {
        printf("branch %d: %s\n", list[i].branch, list[i].name);
    }
    return 0;
}
