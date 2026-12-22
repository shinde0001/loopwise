#include <stdio.h>

struct commit {
    int id;
    int parent;
};

int main(void) {
    struct commit history[3] = {{101, -1}, {102, 0}, {103, 1}};
    int i = 2;
    while (i >= 0) {
        printf("commit %d\n", history[i].id);
        i = history[i].parent;
    }
    return 0;
}
